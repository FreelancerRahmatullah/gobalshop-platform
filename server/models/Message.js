const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  sender: { type: String, enum: ["user", "admin"], required: true },
  adminName: { type: String, default: "" },
  text: { type: String, default: "" },
  attachment: { type: String, default: "" },
  attachmentName: { type: String, default: "" },
  isRatingRequest: { type: Boolean, default: false },
  isRatingRequest: { type: Boolean, default: false },
  isClosed: { type: Boolean, default: false },
  // ২৪ ঘণ্টা (86400 সেকেন্ড) পর MongoDB থেকে মেসেজ ও ছবি অটোমেটিক ডিলিট হয়ে যাবে
  createdAt: { type: Date, default: Date.now, expires: 86400 },
});
// ৩০ দিনের পুরানো সব চ্যাট মেসেজ ও ছবি ডাটাবেস থেকে অটো-ডিলিট হবে
messageSchema.index({ createdAt: 1 }, { expireAfterSeconds: 2592000 });

module.exports = mongoose.model("Message", messageSchema);
