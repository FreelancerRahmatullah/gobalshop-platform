const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const { protect, admin } = require("../middleware/authMiddleware");
const SSLCommerzPayment = require("sslcommerz-lts");
const sendAutoEmail = require("../utils/sendEmail");

const store_id = process.env.STORE_ID || "testbox";
const store_passwd = process.env.STORE_PASSWD || "qwerty";
const is_live = process.env.IS_LIVE === "true";

// লাইভ ও লোকাল উভয় পরিবেশে কাজ করার জন্য ডাইনামিক URL
const backendBase = process.env.BACKEND_URL || "http://localhost:5000";
const frontendBase = process.env.FRONTEND_URL || "http://localhost:5173";

const CURRENCY_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  CAD: 1.38,
  AUD: 1.52,
  BDT: 120,
};

// ১. কাস্টমার নতুন অর্ডার তৈরি করবে (অ্যাডমিন ব্লকড)
router.post("/orders", protect, async (req, res) => {
  if (req.user && req.user.isAdmin) {
    return res
      .status(403)
      .json({ message: "Admins are not allowed to place orders." });
  }

  const {
    orderItems,
    paymentMethod,
    totalPrice,
    shippingAddress,
    isPaid,
    paidAt,
  } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: "No order items found" });
  }

  try {
    const order = new Order({
      user: req.user._id,
      orderItems,
      paymentMethod,
      shippingAddress: shippingAddress || "Digital Delivery",
      totalPrice,
      isPaid: isPaid || false,
      paidAt: paidAt || null,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ২. লগইন করা কাস্টমারের নিজের অর্ডারগুলো দেখা (/myorders এবং /my-orders দুটোই সাপোর্ট করবে)
router.get(["/myorders", "/my-orders"], protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৩. অ্যাডমিনের জন্য সব অর্ডার দেখা
router.get("/orders", protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("user", "id name email")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৪. অর্ডারের স্ট্যাটাস আপডেট করা ও কাস্টমারকে অটো-ইমেইল পাঠানো (Admin Only)
router.put("/orders/:id/status", protect, admin, async (req, res) => {
  const { status } = req.body;
  try {
    const order = await Order.findById(req.params.id).populate(
      "user",
      "name email",
    );
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    if (status === "Delivered") {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
      order.isPaid = true;
    }

    const updatedOrder = await order.save();

    if (order.user?.email) {
      await sendAutoEmail({
        to: order.user.email,
        subject: `Order Status Updated: ${status} - GobalShop.com`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 12px;">
            <h2 style="color: #0f172a;">Order Update: ${status}</h2>
            <p>Hello <strong>${order.user.name}</strong>,</p>
            <p>Your order <strong>#${order._id.toString().slice(-6).toUpperCase()}</strong> status has been updated to <strong style="color: #059669;">${status}</strong>.</p>
            ${status === "Delivered" ? "<p>🎉 Your project/asset is now ready! Log in to <strong>My Orders</strong> to download your official PDF Invoice and leave a review.</p>" : ""}
          </div>
        `,
      });
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৫. মাল্টি-কারেন্সি SSLCommerz পেমেন্ট সেশন শুরু করা
router.post("/sslcommerz-init", protect, async (req, res) => {
  const {
    packageName,
    serviceTitle,
    amount,
    selectedCurrency,
    orderItems,
    couponCode,
    discountAmount,
  } = req.body;

  const targetCurrency = CURRENCY_RATES[selectedCurrency]
    ? selectedCurrency
    : "USD";
  const convertedAmount = Number(
    (Number(amount) * CURRENCY_RATES[targetCurrency]).toFixed(2),
  );

  const finalCurrency = is_live ? targetCurrency : "BDT";
  const finalAmount = is_live
    ? convertedAmount
    : Math.round(Number(amount) * CURRENCY_RATES.BDT);

  const tran_id = "TXN_" + Date.now();

  try {
    const itemsToSave =
      Array.isArray(orderItems) && orderItems.length > 0
        ? orderItems
        : [
            {
              title: `${serviceTitle} - ${packageName}`,
              qty: 1,
              price: Number(amount),
            },
          ];

    // পেমেন্ট গেটওয়েতে পাঠানোর আগে পেন্ডিং অবস্থায় অর্ডারটি সেভ রাখা হচ্ছে
    await Order.create({
      user: req.user._id,
      orderItems: itemsToSave,
      paymentMethod: `SSLCommerz (${targetCurrency})`,
      totalPrice: Number(amount),
      couponCode: couponCode || "",
      discountAmount: Number(discountAmount || 0),
      transactionId: tran_id,
      isPaid: false,
      status: "Pending",
    });

    const data = {
      total_amount: finalAmount,
      currency: finalCurrency,
      tran_id: tran_id,
      success_url: `${backendBase}/api/payments/ssl-success/${tran_id}`,
      fail_url: `${backendBase}/api/payments/ssl-fail/${tran_id}`,
      cancel_url: `${backendBase}/api/payments/ssl-cancel/${tran_id}`,
      ipn_url: `${backendBase}/api/payments/ipn`,
      shipping_method: "NO",
      product_name: serviceTitle
        ? `${serviceTitle} - ${packageName}`
        : itemsToSave[0]?.title || "GobalShop Digital Order",
      product_category: "Digital Service",
      product_profile: "non-physical-goods",
      cus_name: req.user.name || "Global Client",
      cus_email: req.user.email || "client@gobalshop.com",
      cus_add1: "International Digital",
      cus_city: "Global",
      cus_postcode: "1000",
      cus_country: "Bangladesh",
      cus_phone: req.user.phone || "01774060159",
    };

    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
    const apiResponse = await sslcz.init(data);

    if (apiResponse?.GatewayPageURL) {
      res.json({ url: apiResponse.GatewayPageURL });
    } else {
      await Order.findOneAndDelete({ transactionId: tran_id });
      res.status(400).json({
        message:
          apiResponse?.failedreason ||
          "SSLCommerz multi-currency session failed.",
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৬. পেমেন্ট সফল হলে অর্ডার Paid আপডেট করে কাস্টমারকে ইমেইল ও অর্ডার পেজে পাঠাবে
router.post("/ssl-success/:tranId", async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      { transactionId: req.params.tranId },
      { isPaid: true, paidAt: Date.now() },
      { new: true },
    ).populate("user", "name email");

    if (order?.user?.email) {
      await sendAutoEmail({
        to: order.user.email,
        subject: `Payment Received & Order Confirmed (#${order._id.toString().slice(-6).toUpperCase()})`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 12px;">
            <h2 style="color: #059669;">Payment Successful, ${order.user.name}!</h2>
            <p>Your SSLCommerz payment of <strong>$${Number(order.totalPrice).toFixed(2)}</strong> is confirmed.</p>
            <p>You can track live progress anytime from your <strong>My Orders</strong> dashboard.</p>
          </div>
        `,
      });
    }
  } catch (error) {
    console.error("SSL Success DB Update Error:", error);
  }
  res.redirect(`${frontendBase}/orders?payment=success`);
});

// ৭. পেমেন্ট ফেইল বা ক্যান্সেল হলে অসম্পূর্ণ অর্ডার ডিলিট করে কার্ট পেজে ফেরত পাঠানো
router.post("/ssl-fail/:tranId", async (req, res) => {
  await Order.findOneAndDelete({ transactionId: req.params.tranId }).catch(
    () => {},
  );
  res.redirect(`${frontendBase}/cart?payment=failed`);
});

router.post("/ssl-cancel/:tranId", async (req, res) => {
  await Order.findOneAndDelete({ transactionId: req.params.tranId }).catch(
    () => {},
  );
  res.redirect(`${frontendBase}/cart?payment=cancelled`);
});

// ৮. COD অর্ডার তৈরি ও কনফার্মেশন ইমেইল পাঠানো
router.post("/create-order", protect, async (req, res) => {
  const { orderItems, totalPrice, paymentMethod, couponCode, discountAmount } =
    req.body;
  try {
    const order = new Order({
      user: req.user._id,
      orderItems,
      totalPrice,
      couponCode: couponCode || "",
      discountAmount: Number(discountAmount || 0),
      paymentMethod: paymentMethod || "Cash on Delivery (COD)",
      isPaid: true,
      paidAt: Date.now(),
      status: "Pending",
    });

    const createdOrder = await order.save();

    await sendAutoEmail({
      to: req.user.email,
      subject: `Order Confirmed (#${createdOrder._id
        .toString()
        .slice(-6)
        .toUpperCase()}) - GobalShop.com`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 12px;">
          <h2 style="color: #059669;">Thank you for your order, ${req.user.name}!</h2>
          <p>Your order <strong>#${createdOrder._id
            .toString()
            .slice(-6)
            .toUpperCase()}</strong> of <strong>$${Number(totalPrice).toFixed(
            2,
          )}</strong> has been received and is currently <strong>Pending</strong>.</p>
          <p>You can track live progress anytime from your <strong>My Orders</strong> dashboard.</p>
        </div>
      `,
    });

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
