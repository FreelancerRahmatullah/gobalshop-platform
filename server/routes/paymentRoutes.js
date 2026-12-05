const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const { protect, admin } = require("../middleware/authMiddleware");
const SSLCommerzPayment = require("sslcommerz-lts");
const sendAutoEmail = require("../utils/sendEmail");

// =========================================================================
// SSLCommerz পেমেন্ট গেটওয়ে ও লাইভ/লোকাল পরিবেশের (Environment) কনফিগারেশন
// =========================================================================
const store_id = process.env.STORE_ID || "testbox";
const store_passwd = process.env.STORE_PASSWD || "qwerty";
const is_live = process.env.IS_LIVE === "true";

// লাইভ সার্ভার (Render/Vercel) এবং লোকাল কম্পিউটারের ডাইনামিক URL
// শুরুতে https:// না থাকলেও স্বয়ংক্রিয়ভাবে যুক্ত করে নেবে (যাতে রিডাইরেক্ট কখনো ভুল পাথে না যায়)
const formatBaseUrl = (url, fallback) => {
  if (!url) return fallback;
  const cleanUrl = url.trim().replace(/\/+$/, "");
  return cleanUrl.startsWith("http") ? cleanUrl : `https://${cleanUrl}`;
};

const backendBase = formatBaseUrl(
  process.env.BACKEND_URL,
  "http://localhost:5000",
);
const frontendBase = formatBaseUrl(
  process.env.FRONTEND_URL,
  "http://localhost:5173",
);

// আন্তর্জাতিক মাল্টি-কারেন্সি কনভার্সন রেট (USD বেস কারেন্সি)
const CURRENCY_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  CAD: 1.38,
  AUD: 1.52,
  BDT: 120,
};

// =========================================================================
// ১. কাস্টমার নতুন COD / ম্যানুয়াল অর্ডার তৈরি করবে (/orders এবং /create-order)
// =========================================================================
router.post(["/orders", "/create-order"], protect, async (req, res) => {
  // নিরাপত্তার স্বার্থে Admin বা Owner অ্যাকাউন্ট থেকে অর্ডার করা নিষিদ্ধ
  if (req.user && (req.user.isAdmin || req.user.isOwner)) {
    return res
      .status(403)
      .json({ message: "Admins and Owners are not allowed to place orders." });
  }

  const {
    orderItems,
    paymentMethod,
    totalPrice,
    shippingAddress,
    couponCode,
    discountAmount,
    isPaid,
    paidAt,
  } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: "No order items found" });
  }

  try {
    const order = new Order({
      user: req.user._id,
      orderItems: orderItems.map((item) => ({
        ...item,
        image: item.image || "/logo.png",
      })),
      paymentMethod,
      shippingAddress: shippingAddress || "Digital Delivery",
      totalPrice,
      couponCode: couponCode || "",
      discountAmount: Number(discountAmount || 0),
      isPaid: isPaid || false,
      paidAt: paidAt || null,
      status: "Pending",
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// =========================================================================
// ২. লগইন করা কাস্টমারের নিজের সব অর্ডার ডাটাবেস থেকে লোড করা
// =========================================================================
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

// =========================================================================
// ৩. কাস্টমার শুধুমাত্র নিজের Pending অর্ডারটি নিরাপদে ক্যান্সেল করতে পারবেন
// =========================================================================
router.put("/my-orders/:id/cancel", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    // অর্ডারটি এই কাস্টমারের নিজের অ্যাকাউন্টের কি না তা যাচাই করা হচ্ছে
    if (order.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You are not authorized to cancel this order." });
    }

    const currentStatus =
      order.status || (order.isDelivered ? "Delivered" : "Pending");
    if (currentStatus !== "Pending") {
      return res
        .status(400)
        .json({ message: "Only Pending orders can be cancelled." });
    }

    order.status = "Cancelled";
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// =========================================================================
// ৪. অ্যাডমিন প্যানেলের জন্য সব কাস্টমারের অর্ডার তালিকা লোড করা
// =========================================================================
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

// =========================================================================
// ৫. অ্যাডমিন কর্তৃক অর্ডার স্ট্যাটাস ও ডেলিভারি লিংক আপডেট + অটো-ইমেইল পাঠানো
// =========================================================================
router.put("/orders/:id/status", protect, admin, async (req, res) => {
  const { status, deliveryLink } = req.body;
  try {
    const order = await Order.findById(req.params.id).populate(
      "user",
      "name email",
    );
    if (!order) return res.status(404).json({ message: "Order not found" });

    // অর্ডারের নতুন স্ট্যাটাস ও সোর্স কোড ডাউনলোড লিংক সেভ করা হচ্ছে
    order.status = status;
    if (deliveryLink !== undefined) {
      order.deliveryLink = deliveryLink.trim();
    }
    if (status === "Delivered") {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
      order.isPaid = true;
    }

    const updatedOrder = await order.save();
    // সাথে সাথেই ফ্রন্টএন্ডে সফল রেসপন্স পাঠানো হচ্ছে (যাতে পেজ আটকে না থাকে)
    res.json(updatedOrder);

    // ব্যাকগ্রাউন্ডে কাস্টমারের জিমেইলে আপডেট ও ডাউনলোড লিংক পাঠানো হচ্ছে
    if (order.user?.email) {
      const linkHtml = updatedOrder.deliveryLink
        ? `<p style="margin-top:14px;"><a href="${updatedOrder.deliveryLink}" style="background:#059669;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold;">📦 Download Project / Source Code</a></p>`
        : "";

      sendAutoEmail({
        to: order.user.email,
        subject: `Order Status Updated: ${status} - GobalShop.com`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 12px;">
            <h2 style="color: #0f172a;">Order Update: ${status}</h2>
            <p>Hello <strong>${order.user.name}</strong>,</p>
            <p>Your order <strong>#${order._id.toString().slice(-6).toUpperCase()}</strong> status is now <strong style="color: #059669;">${status}</strong>.</p>
            ${linkHtml}
          </div>
        `,
      }).catch((err) => console.error("Background Email Error:", err.message));
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// =========================================================================
// ৬. মাল্টি-কারেন্সি SSLCommerz অনলাইন পেমেন্ট গেটওয়ে সেশন শুরু করা
// =========================================================================
router.post("/sslcommerz-init", protect, async (req, res) => {
  const {
    packageName,
    serviceTitle,
    amount,
    selectedCurrency,
    orderItems,
    couponCode,
    discountAmount,
    shippingAddress,
  } = req.body;

  const targetCurrency = CURRENCY_RATES[selectedCurrency]
    ? selectedCurrency
    : "USD";
  const convertedAmount = Number(
    (Number(amount) * CURRENCY_RATES[targetCurrency]).toFixed(2),
  );

  // স্যান্ডবক্স (টেস্ট) মোডে BDT এবং লাইভ মোডে নির্বাচিত কারেন্সি ব্যবহৃত হবে
  const finalCurrency = is_live ? targetCurrency : "BDT";
  const finalAmount = is_live
    ? convertedAmount
    : Math.round(Number(amount) * CURRENCY_RATES.BDT);

  const tran_id = "TXN_" + Date.now();

  try {
    const itemsToSave =
      Array.isArray(orderItems) && orderItems.length > 0
        ? orderItems.map((item) => ({
            ...item,
            image: item.image || "/logo.png",
          }))
        : [
            {
              title: `${serviceTitle || "Custom Service"} - ${packageName || "Standard Package"}`,
              qty: 1,
              price: Number(amount),
              image: "/logo.png",
            },
          ];

    // পেমেন্ট গেটওয়েতে পাঠানোর আগে পেন্ডিং অবস্থায় অর্ডারটি সেভ রাখা হচ্ছে
    await Order.create({
      user: req.user._id,
      orderItems: itemsToSave,
      paymentMethod: `SSLCommerz (${targetCurrency})`,
      shippingAddress: shippingAddress || "Digital Delivery",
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

// =========================================================================
// ৭. পেমেন্ট সফল হলে অর্ডার Paid আপডেট করে কাস্টমারকে ইমেইল ও অর্ডার পেজে পাঠানো
// =========================================================================
router.post("/ssl-success/:tranId", async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      { transactionId: req.params.tranId },
      { isPaid: true, paidAt: Date.now() },
      { new: true },
    ).populate("user", "name email");

    if (order?.user?.email) {
      sendAutoEmail({
        to: order.user.email,
        subject: `Payment Received & Order Confirmed (#${order._id.toString().slice(-6).toUpperCase()})`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 12px;">
            <h2 style="color: #059669;">Payment Successful, ${order.user.name}!</h2>
            <p>Your SSLCommerz payment of <strong>$${Number(order.totalPrice).toFixed(2)}</strong> is confirmed.</p>
            <p>You can track live progress anytime from your <strong>My Orders</strong> dashboard.</p>
          </div>
        `,
      }).catch((err) => console.error("SSL Success Email Error:", err.message));
    }
  } catch (error) {
    console.error("SSL Success DB Update Error:", error);
  }
  res.redirect(`${frontendBase}/orders?payment=success`);
});

// =========================================================================
// ৮. পেমেন্ট ফেইল বা ক্যান্সেল হলে অসম্পূর্ণ অর্ডার মুছে কার্ট পেজে ফেরত পাঠানো
// =========================================================================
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

// =========================================================================
// ৯. ওনার কর্তৃক এক ক্লিকে অপ্রয়োজনীয় ডাটা মুছে MongoDB স্টোরেজ খালি করা
// =========================================================================
router.delete("/cleanup-junk", protect, admin, async (req, res) => {
  if (!req.user.isOwner) {
    return res.status(403).json({ message: "Only Site Owner can clean database." });
  }

  try {
    const User = require("../models/User");
    const Message = require("../models/Message");

    // ১. সব Cancelled এবং আনপেইড পরিত্যক্ত অর্ডার ডিলিট
    const deletedOrders = await Order.deleteMany({
      $or: [{ status: "Cancelled" }, { isPaid: false, status: "Pending" }],
    });

    // ২. সব ক্লোজ হওয়া পুরানো সাপোর্ট চ্যাট ডিলিট
    const deletedChats = await Message.deleteMany({ isClosed: true });

    // ৩. Rejected হওয়া KYC-এর ভারী ছবি মুছে ফেলা (ইউজারের অ্যাকাউন্ট অক্ষত থাকবে)
    await User.updateMany(
      { kycStatus: "rejected" },
      { $set: { nidImage: "", nidBackImage: "" } }
    );

    res.json({
      message: `🧹 Database Cleaned! Removed ${deletedOrders.deletedCount} junk orders & ${deletedChats.deletedCount} closed chats.`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;
