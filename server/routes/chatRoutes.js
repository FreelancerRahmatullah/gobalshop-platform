const express = require("express");
const router = express.Router();
const Message = require("../models/Message");
const { protect, admin } = require("../middleware/authMiddleware");
const SupportRating = require("../models/SupportRating");

/**
 * ============================================================================
 * HELPER FUNCTION: অটোমেটিক সেন্টিমেন্ট ও রেটিং বিশ্লেষণ (Auto-Rating Logic)
 * ============================================================================
 * কাজ: কাস্টমার যদি ম্যানুয়ালি রেটিং না দিয়েই চ্যাট বক্স বন্ধ (Close) করে দেন,
 * তবে কাস্টমারের পাঠানো মেসেজগুলোর পজিটিভ ও নেগেটিভ শব্দ বিশ্লেষণ করে
 * স্বয়ংক্রিয়ভাবে ১ থেকে ৫-এর মধ্যে একটি রেটিং ও ফিডব্যাক তৈরি করে।
 */
const analyzeConversationRating = (userMessages) => {
  // কাস্টমারের সব মেসেজ একসাথে করে ছোট হাতের অক্ষরে রূপান্তর করা হচ্ছে
  const combined = userMessages
    .map((m) => m.text || "")
    .join(" ")
    .toLowerCase();

  // কাস্টমার যদি শুধু ছবি/ফাইল পাঠিয়ে থাকেন (কোনো টেক্সট না থাকে), তবে ডিফল্ট ৪ রেটিং দেওয়া হবে
  if (!combined.trim()) {
    return {
      rating: 4,
      feedback:
        "Auto-rated: Neutral conversation closed without manual rating.",
    };
  }

  // পজিটিভ ও নেগেটিভ শব্দের তালিকা (বাংলা ও ইংরেজি)
  const positiveWords = [
    "thank",
    "thanks",
    "good",
    "great",
    "awesome",
    "nice",
    "best",
    "love",
    "helpful",
    "ok",
    "okay",
    "ধন্যবাদ",
    "ভালো",
    "সুন্দর",
    "অসাধারণ",
    "ঠিক আছে",
  ];
  const negativeWords = [
    "bad",
    "worst",
    "slow",
    "late",
    "problem",
    "issue",
    "error",
    "fraud",
    "fake",
    "poor",
    "খারাফ",
    "বাজে",
    "সমস্যা",
    "দেরি",
    "হয় না",
  ];

  // ডিফল্ট স্কোর ৪ থেকে শুরু হবে; পজিটিভ শব্দে +১ এবং নেগেটিভ শব্দে -২ হবে
  let score = 4;
  positiveWords.forEach((w) => {
    if (combined.includes(w)) score += 1;
  });
  negativeWords.forEach((w) => {
    if (combined.includes(w)) score -= 2;
  });

  // চূড়ান্ত রেটিং সবসময় ১ থেকে ৫-এর মধ্যে সীমাবদ্ধ রাখা হচ্ছে
  const finalRating = Math.min(5, Math.max(1, score));

  // রেটিং অনুযায়ী অটো-জেনারেটেড সামারি তৈরি
  const summary =
    finalRating >= 4
      ? "Auto-rated: Positive customer interaction detected."
      : finalRating === 3
        ? "Auto-rated: Neutral customer interaction."
        : "Auto-rated: Customer expressed issues or dissatisfaction.";

  return { rating: finalRating, feedback: summary };
};

/**
 * @route   GET /api/chat/my-messages
 * @desc    লগইন করা কাস্টমারের নিজস্ব সব চ্যাট মেসেজ লোড করার জন্য
 * @access  Private (শুধুমাত্র লগইন করা ইউজার)
 */
// ১. কাস্টমার শুধু তার চলমান (Active) সেশনের মেসেজ দেখবে
router.get("/my-messages", protect, async (req, res) => {
  try {
    const messages = await Message.find({
      user: req.user._id,
      isClosed: { $ne: true },
    }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * @route   POST /api/chat/send
 * @desc    কাস্টমার সাপোর্ট টিমকে নতুন টেক্সট মেসেজ বা ফাইল/ছবি পাঠাবে
 * @access  Private (শুধুমাত্র লগইন করা ইউজার)
 */
router.post("/send", protect, async (req, res) => {
  const { text, attachment, attachmentName } = req.body;

  // টেক্সট অথবা ফাইল—কোনোটিই না থাকলে এরর রিটার্ন করবে
  if (!text?.trim() && !attachment) {
    return res.status(400).json({ message: "Message or file is required." });
  }

  try {
    const msg = await Message.create({
      user: req.user._id,
      userName: req.user.name,
      userEmail: req.user.email,
      sender: "user", // মেসেজটি কাস্টমার পাঠিয়েছে তা বোঝাতে
      text: (text || "").trim(),
      attachment: attachment || "",
      attachmentName: attachmentName || "",
    });
    res.status(201).json(msg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * @route   GET /api/chat/admin/all
 * @desc    অ্যাডমিন প্যানেলে সব কাস্টমারের চ্যাট মেসেজ একসাথে দেখার জন্য
 * @access  Private/Admin (শুধুমাত্র অ্যাডমিন)
 */
router.get("/admin/all", protect, admin, async (req, res) => {
  try {
    const messages = await Message.find({}).sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * @route   POST /api/chat/admin/reply/:userId
 * @desc    অ্যাডমিন নির্দিষ্ট কোনো কাস্টমারকে রিপ্লাই বা ফাইল পাঠাবে
 * @access  Private/Admin (শুধুমাত্র অ্যাডমিন)
 */
router.post("/admin/reply/:userId", protect, admin, async (req, res) => {
  const { text, userName, userEmail, attachment, attachmentName } = req.body;

  if (!text?.trim() && !attachment) {
    return res.status(400).json({ message: "Reply or file is required." });
  }

  try {
    const msg = await Message.create({
      user: req.params.userId, // যে কাস্টমারকে রিপ্লাই দেওয়া হচ্ছে তার ID
      userName: userName || "Customer",
      userEmail: userEmail || "",
      sender: "admin", // মেসেজটি অ্যাডমিন পাঠিয়েছে তা বোঝাতে
      adminName: req.user.name || "Admin Support", // রিপ্লাই দেওয়া অ্যাডমিনের আসল নাম সেভ হবে
      text: (text || "").trim(),
      attachment: attachment || "",
      attachmentName: attachmentName || "",
    });
    res.status(201).json(msg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * @route   POST /api/chat/admin/request-rating/:userId
 * @desc    কথোপকথন শেষে অ্যাডমিন কাস্টমারকে রেটিং দেওয়ার রিকোয়েস্ট কার্ড পাঠাবে
 * @access  Private/Admin (শুধুমাত্র অ্যাডমিন)
 */
router.post(
  "/admin/request-rating/:userId",
  protect,
  admin,
  async (req, res) => {
    try {
      const { userName, userEmail } = req.body;
      const msg = await Message.create({
        user: req.params.userId,
        userName: userName || "Customer",
        userEmail: userEmail || "",
        sender: "admin",
        adminName: req.user.name || "Support Team",
        text: "Please rate your support experience with us:",
        isRatingRequest: true, // ফ্রন্টএন্ডে এই ফ্ল্যাগ দেখে রেটিং কার্ড রেন্ডার হবে
      });
      res.status(201).json(msg);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
);

/**
 * @route   POST /api/chat/rate-support
 * @desc    কাস্টমার নিজ ইচ্ছায় ম্যানুয়ালি সাপোর্ট সার্ভিসের রেটিং ও ফিডব্যাক জমা দেবে
 * @access  Private (শুধুমাত্র লগইন করা ইউজার)
 */
router.post("/rate-support", protect, async (req, res) => {
  try {
    const { adminName, rating, feedback } = req.body;
    const saved = await SupportRating.create({
      user: req.user._id,
      userName: req.user.name,
      userEmail: req.user.email,
      adminName: adminName || "Support Team",
      rating: Number(rating),
      feedback: (feedback || "").trim(),
      isAutoRated: false, // কাস্টমার নিজে রেটিং দিয়েছেন তা নিশ্চিত করতে
    });
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * @route   GET /api/chat/support-ratings
 * @desc    অ্যাডমিন বা ওনার প্যানেলে কাস্টমারদের দেওয়া সব রেটিং ও অভিযোগ দেখার জন্য
 * @access  Private/Admin (শুধুমাত্র অ্যাডমিন)
 */
router.get("/support-ratings", protect, admin, async (req, res) => {
  try {
    // সর্বশেষ রেটিংগুলো সবার উপরে (Descending) দেখানো হবে
    const ratings = await SupportRating.find({}).sort({ createdAt: -1 });
    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * @route   DELETE /api/chat/clear-my-chat
 * @desc    কাস্টমার চ্যাট ক্লোজ (X) করলে অটো-রেটিং সংরক্ষণ করে ডাটাবেস থেকে চ্যাট হিস্ট্রি মুছে ফেলবে
 * @access  Private (শুধুমাত্র লগইন করা ইউজার)
 */
// ২. কাস্টমার চ্যাট ক্লোজ (X) বা রেটিং দিলে মেসেজ ডিলিট না হয়ে Closed Archive-এ চলে যাবে
router.delete("/clear-my-chat", protect, async (req, res) => {
  const { alreadyRated } = req.body || {};
  try {
    const activeMsgs = await Message.find({
      user: req.user._id,
      isClosed: { $ne: true },
    });
    const adminMsgs = activeMsgs.filter((m) => m.sender === "admin");
    const userMsgs = activeMsgs.filter((m) => m.sender === "user");

    // ম্যানুয়াল রেটিং না দিয়ে ক্লোজ করলে কথার ধরন বুঝে অটো-রেটিং তৈরি হবে
    if (!alreadyRated && adminMsgs.length > 0 && userMsgs.length > 0) {
      const lastAdmin = adminMsgs[adminMsgs.length - 1];
      const autoResult = analyzeConversationRating(userMsgs);
      await SupportRating.create({
        user: req.user._id,
        userName: req.user.name,
        userEmail: req.user.email,
        adminName: lastAdmin.adminName || "Support Team",
        rating: autoResult.rating,
        feedback: autoResult.feedback,
        isAutoRated: true,
      });
    }

    // মেসেজগুলো ডিলিট না করে Closed Archive-এ পাঠানো হচ্ছে (২৪ ঘণ্টা পর অটো-ডিলিট হবে)
    await Message.updateMany(
      { user: req.user._id, isClosed: { $ne: true } },
      { $set: { isClosed: true } },
    );

    res.json({ message: "Session archived safely." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// অ্যাডমিন বা ওনার কর্তৃক সাপোর্ট রেটিং ডিলিট করা
router.delete("/support-ratings/:id", protect, admin, async (req, res) => {
  try {
    await SupportRating.findByIdAndDelete(req.params.id);
    res.json({ message: "Support rating deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;
