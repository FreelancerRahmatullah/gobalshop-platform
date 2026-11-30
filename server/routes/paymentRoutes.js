const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect, admin } = require('../middleware/authMiddleware');

const SSLCommerzPayment = require('sslcommerz-lts');

const store_id = process.env.STORE_ID || 'testbox';
const store_passwd = process.env.STORE_PASSWD || 'qwerty';
const is_live = process.env.IS_LIVE === 'true'; 

// @desc    Create a new Order (Customers Only - Admins Blocked)
// @route   POST /api/payments/orders
router.post('/orders', protect, async (req, res) => {
  if (req.user && req.user.isAdmin) {
    return res.status(403).json({ message: 'Admins are not allowed to place orders.' });
  }

  const { orderItems, paymentMethod, totalPrice, shippingAddress, isPaid, paidAt } = req.body;
  if (orderItems && orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items found' });
  }

  try {
    const order = new Order({
      user: req.user._id,
      orderItems,
      paymentMethod,
      shippingAddress: shippingAddress || 'Digital Delivery',
      totalPrice,
      isPaid: isPaid || false,
      paidAt: paidAt || null
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// @desc    Get logged in user's orders (For Tracking Page)
// @route   GET /api/payments/myorders
router.get('/myorders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all orders (For Admin Panel)
// @route   GET /api/payments/orders
router.get('/orders', protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({}).populate('user', 'id name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update order status (Admin Only)
// @route   PUT /api/payments/orders/:id/status
router.put('/orders/:id/status', protect, admin, async (req, res) => {
  const { status } = req.body;
  try {
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = status;
      if (status === 'Delivered') {
        order.isDelivered = true;
        order.deliveredAt = Date.now();
        order.isPaid = true; // COD হলে ডেলিভারির পর পেমেন্ট কনফার্ম হবে
      }
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// কারেন্সি কনভার্সন রেট (USD ভিত্তিক)
const CURRENCY_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  CAD: 1.38,
  AUD: 1.52,
  BDT: 120
};

// @desc    Initialize Multi-Currency SSLCommerz Payment Session
// @route   POST /api/payments/sslcommerz-init
router.post('/sslcommerz-init', protect, async (req, res) => {
  const { packageName, serviceTitle, amount, selectedCurrency } = req.body;
  
  const targetCurrency = CURRENCY_RATES[selectedCurrency] ? selectedCurrency : 'USD';
  const convertedAmount = Number((Number(amount) * CURRENCY_RATES[targetCurrency]).toFixed(2));

  // লাইভ মোডে কাস্টমারের সিলেক্ট করা কারেন্সি যাবে, স্যান্ডবক্সে BDT তে কনভার্ট হয়ে যাবে
  const finalCurrency = is_live ? targetCurrency : 'BDT';
  const finalAmount = is_live ? convertedAmount : Math.round(Number(amount) * CURRENCY_RATES.BDT);

  const tran_id = 'TXN_' + Date.now();

  const data = {
    total_amount: finalAmount,
    currency: finalCurrency,
    tran_id: tran_id,
    success_url: `http://localhost:5000/api/payments/ssl-success/${tran_id}`,
    fail_url: `http://localhost:5000/api/payments/ssl-fail`,
    cancel_url: `http://localhost:5000/api/payments/ssl-cancel`,
    ipn_url: `http://localhost:5000/api/payments/ipn`,
    shipping_method: 'NO',
    product_name: `${serviceTitle} - ${packageName}`,
    product_category: 'Digital Service',
    product_profile: 'non-physical-goods',
    cus_name: req.user.name || 'Global Client',
    cus_email: req.user.email || 'client@gobalshop.com',
    cus_add1: 'International Digital',
    cus_city: 'Global',
    cus_postcode: '1000',
    cus_country: 'Bangladesh',
    cus_phone: '01700000000',
  };

  try {
    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
    const apiResponse = await sslcz.init(data);
    
    if (apiResponse?.GatewayPageURL) {
      res.json({ url: apiResponse.GatewayPageURL });
    } else {
      res.status(400).json({ 
        message: apiResponse?.failedreason || 'SSLCommerz multi-currency session failed.' 
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// পেমেন্ট সফল হলে কাস্টমারকে অর্ডার পেজে পাঠাবে
router.post('/ssl-success/:tranId', async (req, res) => {
  res.redirect('http://localhost:5173/orders?payment=success');
});

router.post('/ssl-fail', async (req, res) => {
  res.redirect('http://localhost:5173/services?payment=failed');
});

router.post('/ssl-cancel', async (req, res) => {
  res.redirect('http://localhost:5173/services?payment=cancelled');
});

// @desc    Get all customer orders (Admin Only)
// @route   GET /api/payments/orders
router.get('/orders', protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update order status (Admin Only)
// @route   PUT /api/payments/orders/:id/status
router.put('/orders/:id/status', protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = req.body.status;
      if (req.body.status === 'Delivered') {
        order.isDelivered = true;
        order.deliveredAt = Date.now();
      }
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// @desc    Create COD Order for testing
// @route   POST /api/payments/create-order
router.post('/create-order', protect, async (req, res) => {
  const { orderItems, totalPrice, paymentMethod } = req.body;
  try {
    const order = new Order({
      user: req.user._id,
      orderItems,
      totalPrice,
      paymentMethod: paymentMethod || 'Cash on Delivery (COD)',
      isPaid: true, // টেস্টিংয়ের সুবিধার্থে Paid রাখা হলো যাতে আপনি রিভিউ অপশন টেস্ট করতে পারেন
      paidAt: Date.now(),
      status: 'Pending'
    });
    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get logged-in user's orders
// @route   GET /api/payments/my-orders
router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Cancel order by customer (Only allowed if status is Pending)
// @route   PUT /api/payments/cancel-order/:id
router.put('/cancel-order/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    // অর্ডারটি এই কাস্টমারেরই কি না যাচাই করা হচ্ছে
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to cancel this order' });
    }

    // শুধুমাত্র Pending অবস্থায় থাকলেই ক্যানসেল করা যাবে
    if (order.status && order.status !== 'Pending') {
      return res.status(400).json({ 
        message: `Cannot cancel! Order is already ${order.status}.` 
      });
    }

    order.status = 'Cancelled';
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update order status (Admin Only - Blocked if already Cancelled)
// @route   PUT /api/payments/orders/:id/status
router.put('/orders/:id/status', protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    // কাস্টমার অর্ডার ক্যানসেল করে ফেললে অ্যাডমিন আর স্ট্যাটাস পরিবর্তন করতে পারবে না
    if (order.status === 'Cancelled') {
      return res.status(400).json({ 
        message: 'This order was cancelled by the customer and is permanently locked.' 
      });
    }

    order.status = req.body.status;
    if (req.body.status === 'Delivered') {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
    }

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



module.exports = router;
