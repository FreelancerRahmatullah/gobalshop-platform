const express = require('express');
const router = express.Router();
const Coupon = require('../models/Coupon');
const { protect, admin } = require('../middleware/authMiddleware');

// ১. কাস্টমার চেকআউট পেজে কুপন যাচাই করবে
router.post('/validate', protect, async (req, res) => {
  const { code } = req.body;
  try {
    const cleanCode = (code || '').trim().toUpperCase();
    const coupon = await Coupon.findOne({ code: cleanCode, isActive: true });

    if (!coupon) {
      return res.status(404).json({ message: '❌ Invalid promo code!' });
    }
    if (new Date() > new Date(coupon.expiresAt)) {
      return res.status(400).json({ message: '⚠️ This promo code has expired.' });
    }

    res.json({
      code: coupon.code,
      discountPercent: coupon.discountPercent,
      message: `🎉 Promo "${coupon.code}" applied! (${coupon.discountPercent}% OFF)`
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ২. অ্যাডমিন সব কুপন দেখবে
router.get('/', protect, admin, async (req, res) => {
  const coupons = await Coupon.find({}).sort({ createdAt: -1 });
  res.json(coupons);
});

// ৩. অ্যাডমিন নতুন কুপন তৈরি করবে
router.post('/', protect, admin, async (req, res) => {
  const { code, discountPercent, validDays } = req.body;
  try {
    const cleanCode = (code || '').trim().toUpperCase();
    if (!cleanCode || !discountPercent) {
      return res.status(400).json({ message: 'Code and discount % are required.' });
    }
    if (await Coupon.findOne({ code: cleanCode })) {
      return res.status(400).json({ message: 'Coupon code already exists!' });
    }

    const days = Number(validDays) || 7;
    const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

    const created = await Coupon.create({
      code: cleanCode,
      discountPercent: Number(discountPercent),
      expiresAt
    });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৪. অ্যাডমিন কুপন ডিলিট করবে
router.delete('/:id', protect, admin, async (req, res) => {
  await Coupon.findByIdAndDelete(req.params.id);
  res.json({ message: 'Coupon deleted' });
});

module.exports = router;
