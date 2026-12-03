const mongoose = require('mongoose');

const supportRatingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  adminName: { type: String, required: true },
  isAutoRated: { type: Boolean, default: false },
  rating: { type: Number, required: true, min: 1, max: 5 },
  feedback: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('SupportRating', supportRatingSchema);
