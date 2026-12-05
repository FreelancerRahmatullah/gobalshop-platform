const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");
const { protect, admin } = require("../middleware/authMiddleware");
const sendAutoEmail = require("../utils/sendEmail");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateToken = (id, sessionId) => {
  return jwt.sign({ id, sessionId }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

const otpStore = new Map();
const resetOtpStore = new Map(); // পাসওয়ার্ড রিকভারি OTP সংরক্ষণের জন্য

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

const isStrongPassword = (pwd) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(pwd || "");

// ১. রেজিস্ট্রেশনের আগে ৬ সংখ্যার Gmail OTP পাঠানো
router.post("/send-otp", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const cleanEmail = (email || "").toLowerCase().trim();
    if (!name || !cleanEmail || !password)
      return res.status(400).json({ message: "Please fill in all fields." });
    if (!isStrongPassword(password))
      return res.status(400).json({
        message:
          "Password must have 8+ chars, 1 Uppercase, 1 Lowercase & 1 Number.",
      });
    if (await User.findOne({ email: cleanEmail }))
      return res.status(400).json({ message: "Email is already registered!" });

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore.set(cleanEmail, {
      name,
      email: cleanEmail,
      password,
      otp: otpCode,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });

    await sendAutoEmail({
      from: `"GobalShop.com Security" <${process.env.EMAIL_USER}>`,
      to: cleanEmail,
      subject: `${otpCode} is your GobalShop.com Verification Code`,
      html: `<h2>Your 6-digit verification code: <strong>${otpCode}</strong></h2><p>Valid for 10 minutes.</p>`,
    });

    res.json({ message: `✅ 6-digit code sent to ${cleanEmail}` });
  } catch (error) {
    res.status(500).json({ message: "Failed to send Gmail OTP." });
  }
});

// নতুন যোগ করা: পাসওয়ার্ড ভুলে গেলে ৬ সংখ্যার রিকভারি OTP পাঠানো

router.post("/forgot-password", async (req, res) => {
  try {
    const cleanEmail = (req.body.email || "").toLowerCase().trim();
    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return res
        .status(404)
        .json({ message: "No account found with this email." });
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    resetOtpStore.set(cleanEmail, {
      otp: otpCode,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });

    await sendAutoEmail({
      to: cleanEmail,
      subject: `${otpCode} is your Password Reset Code - GobalShop.com`,
      html: `<h2>Password Recovery Code: <strong>${otpCode}</strong></h2><p>Valid for 10 minutes.</p>`,
    });

    res.json({ message: `✅ 6-digit recovery code sent to ${cleanEmail}` });
  } catch (error) {
    console.error("Forgot Password Email Error:", error.message);
    res
      .status(500)
      .json({ message: error.message || "Failed to send reset code." });
  }
});

// OTP যাচাই করে নতুন পাসওয়ার্ড সেট করা (/api/users/reset-password)
router.post("/reset-password", async (req, res) => {
  try {
    const cleanEmail = (req.body.email || "").toLowerCase().trim();
    const { otp, newPassword } = req.body;

    const record = resetOtpStore.get(cleanEmail);
    if (!record || Date.now() > record.expiresAt) {
      return res
        .status(400)
        .json({ message: "Reset code expired. Please request a new one." });
    }

    if (record.otp !== String(otp || "").trim()) {
      return res
        .status(400)
        .json({ message: "❌ Invalid 6-digit recovery code!" });
    }

    if (!isStrongPassword(newPassword)) {
      return res.status(400).json({
        message:
          "Password must have 8+ chars, 1 Uppercase, 1 Lowercase & 1 Number.",
      });
    }

    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    user.password = newPassword;
    await user.save();
    resetOtpStore.delete(cleanEmail);

    res.json({ message: "✅ Password reset successful! You can now login." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ২. OTP যাচাই করে নতুন অ্যাকাউন্ট তৈরি
router.post("/verify-register", async (req, res) => {
  const { email, otp } = req.body;
  try {
    const cleanEmail = (email || "").toLowerCase().trim();
    const record = otpStore.get(cleanEmail);
    if (!record || Date.now() > record.expiresAt)
      return res.status(400).json({ message: "OTP expired." });
    if (record.otp !== (otp || "").trim())
      return res.status(400).json({ message: "❌ Invalid 6-digit code!" });

    const isOwnerEmail =
      process.env.OWNER_EMAIL &&
      cleanEmail === process.env.OWNER_EMAIL.toLowerCase().trim();
    const newSessionId =
      Date.now().toString() + Math.random().toString(36).substring(2);

    const user = await User.create({
      name: record.name,
      email: record.email,
      password: record.password,
      isOwner: Boolean(isOwnerEmail),
      isAdmin: Boolean(isOwnerEmail),
      activeSessionId: newSessionId,
    });

    otpStore.delete(cleanEmail);
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      isOwner: user.isOwner,
      token: generateToken(user._id, newSessionId),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৩. ইমেইল ও পাসওয়ার্ড লগইন
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const cleanEmail = (email || "").toLowerCase().trim();
    const user = await User.findOne({ email: cleanEmail });

    if (user && (await user.matchPassword(password))) {
      if (
        process.env.OWNER_EMAIL &&
        user.email === process.env.OWNER_EMAIL.toLowerCase().trim()
      ) {
        user.isOwner = true;
        user.isAdmin = true;
      }
      const newSessionId =
        Date.now().toString() + Math.random().toString(36).substring(2);
      user.activeSessionId = newSessionId;
      await user.save();

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        isOwner: user.isOwner,
        token: generateToken(user._id, newSessionId),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৪. Google (Gmail) লগইন
router.post("/google-login", async (req, res) => {
  const { credential } = req.body;
  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const cleanEmail = payload.email.toLowerCase().trim();

    let user = await User.findOne({ email: cleanEmail });
    if (!user) {
      user = await User.create({
        name: payload.name || cleanEmail.split("@")[0],
        email: cleanEmail,
        password: Math.random().toString(36).slice(-8) + "Aa1!",
      });
    }

    if (
      process.env.OWNER_EMAIL &&
      user.email === process.env.OWNER_EMAIL.toLowerCase().trim()
    ) {
      user.isOwner = true;
      user.isAdmin = true;
    }

    const newSessionId =
      Date.now().toString() + Math.random().toString(36).substring(2);
    user.activeSessionId = newSessionId;
    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      isOwner: user.isOwner,
      token: generateToken(user._id, newSessionId),
    });
  } catch (error) {
    res.status(401).json({ message: "Google Error: " + error.message });
  }
});
// ৫. কাস্টমার প্রোফাইল ও KYC সাবমিশন
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/verify-profile", protect, async (req, res) => {
  const {
    documentType,
    name,
    email,
    phone,
    waReverseCode,
    telegram,
    tgReverseCode,
    address,
    zipCode,
    country,
    nidNumber,
    nidImage,
    nidBackImage,
  } = req.body;
  try {
    const user = await User.findById(req.user._id);
    if (user.isProfileLocked && user.kycStatus !== "rejected") {
      return res.status(403).json({ message: "Profile is already locked!" });
    }
    user.documentType = documentType || "NID";
    user.name = name || user.name;
    if (email) user.email = email.toLowerCase().trim();
    user.phone = phone;
    user.waReverseCode = waReverseCode || "";
    user.telegram = telegram || "";
    user.tgReverseCode = tgReverseCode || "";
    user.address = address;
    user.zipCode = zipCode;
    user.country = country;
    user.nidNumber = (nidNumber || "").trim().toUpperCase();
    user.nidImage = nidImage;
    user.nidBackImage = nidBackImage || "";
    user.isProfileLocked = true;
    user.kycStatus = "pending";
    res.json(await user.save());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৬. Owner এবং সব Admin-এর জন্য সব ইউজার দেখা ও KYC Approve/Reject করা
router.get("/all-kyc", protect, admin, async (req, res) => {
  try {
    const users = await User.find({})
      .select("-password")
      .sort({ updatedAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/kyc-action/:id", protect, admin, async (req, res) => {
  const { action, reason } = req.body;
  try {
    const isApproved = action === "verified";
    const updateData = {
      kycStatus: action,
      isProfileLocked: isApproved,
      kycRejectionReason: isApproved
        ? ""
        : (
            reason || "Document photo was unclear or information mismatched."
          ).trim(),
    };

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true },
    );

    if (updated?.email) {
      sendAutoEmail({
        to: updated.email,
        subject: isApproved
          ? "Identity Verified! - GobalShop.com"
          : "KYC Verification Update - GobalShop.com",
        html: isApproved
          ? `<h2>Congratulations ${updated.name}!</h2><p>Your identity document has been verified.</p>`
          : `<h2>Action Required, ${updated.name}</h2><p>Your KYC submission was declined. Reason: <strong>${updateData.kycRejectionReason}</strong></p>`,
      }).catch((err) => console.error("KYC Email Error:", err.message));
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৭. শুধুমাত্র Master Owner সাব-অ্যাডমিন বানানো ও KYC পারমিশন দিতে পারবেন
router.put("/toggle-admin/:id", protect, admin, async (req, res) => {
  if (!req.user.isOwner) {
    return res
      .status(403)
      .json({ message: "Only Site Owner can manage admins." });
  }
  try {
    const target = await User.findById(req.params.id);
    if (!target || target.isOwner) {
      return res.status(400).json({ message: "Cannot modify Site Owner." });
    }
    target.isAdmin = !target.isAdmin;
    if (!target.isAdmin) target.canVerifyKyc = false;
    await target.save();
    res.json({
      message: target.isAdmin
        ? `${target.name} is now an Admin.`
        : `Admin access removed from ${target.name}.`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/toggle-kyc-permission/:id", protect, admin, async (req, res) => {
  if (!req.user.isOwner) {
    return res
      .status(403)
      .json({ message: "Only Site Owner can change KYC permissions." });
  }
  try {
    const target = await User.findById(req.params.id);
    if (!target) return res.status(404).json({ message: "User not found." });
    target.canVerifyKyc = !target.canVerifyKyc;
    await target.save();
    res.json({
      message: `KYC verification permission ${target.canVerifyKyc ? "granted to" : "revoked from"} ${target.name}.`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
