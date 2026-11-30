const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { protect, admin } = require('../middleware/authMiddleware');

const analyticsSchema = new mongoose.Schema({
  headline: { type: String, default: 'BIG Sale' },
  totalCompleted: { type: String, default: '1400+' },
  satisfactionRate: { type: String, default: '99.99%' },
  activeUsers: { type: String, default: '520' },
  deliverySpeed: { type: String, default: '1-3 days' },
  bgImage: { 
    type: String, 
    default: 'https://unsplash.com' 
  },
  catalogBgImage: { 
    type: String, 
    default: '' // প্রোডাক্ট ক্যাটালগ সেকশনের ব্যাকগ্রাউন্ড ইমেজ
  }
});
const Analytics = mongoose.models.Analytics || mongoose.model('Analytics', analyticsSchema);

router.get('/', async (req, res) => {
  try {
    let data = await Analytics.findOne();
    if (!data) data = await Analytics.create({});
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/', protect, admin, async (req, res) => {
  try {
    let data = await Analytics.findOne();
    if (!data) data = new Analytics();
    
    data.headline = req.body.headline || data.headline;
    data.totalCompleted = req.body.totalCompleted || data.totalCompleted;
    data.satisfactionRate = req.body.satisfactionRate || data.satisfactionRate;
    data.activeUsers = req.body.activeUsers || data.activeUsers;
    data.deliverySpeed = req.body.deliverySpeed || data.deliverySpeed;
    if (req.body.bgImage !== undefined) data.bgImage = req.body.bgImage;
    if (req.body.catalogBgImage !== undefined) data.catalogBgImage = req.body.catalogBgImage;

    const updated = await data.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
