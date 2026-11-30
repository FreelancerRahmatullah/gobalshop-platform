const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { protect, admin } = require("../middleware/authMiddleware");
const nodemailer = require("nodemailer");
const { OAuth2Client } = require('google-auth-library');
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// টোকেন জেনারেট করার ফাংশন
// টোকেনের ভেতর userId-এর পাশাপাশি sessionId যুক্ত করা হলো
const generateToken = (id, sessionId) => {
  return jwt.sign({ id, sessionId }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// অস্থায়ীভাবে OTP সংরক্ষণ করার মেমোরি স্টোর (১০ মিনিট পর অটো এক্সপায়ার হবে)
const otpStore = new Map();

// প্রতি ১৫ মিনিট পর পর মেয়াদোত্তীর্ণ OTP মেমোরি থেকে পরিষ্কার করা
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of otpStore.entries()) {
    if (now > value.expiresAt) {
      otpStore.delete(key);
    }
  }
}, 15 * 60 * 1000);

// জিমেইল ট্রান্সপোর্টার সেটআপ
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});



// শক্তিশালী পাসওয়ার্ড যাচাই করার ফাংশন (কমপক্ষে ৮ অক্ষর, ১টি Uppercase, ১টি Lowercase, ১টি Number)
const isStrongPassword = (pwd) => {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(pwd || '');
};

// ১. send-otp রাউটের শুরুতে শক্তিশালী পাসওয়ার্ড চেক বসিয়ে দিন:
// if (!isStrongPassword(password)) {
//   return res.status(400).json({ message: 'Password must contain at least 8 characters, 1 Uppercase, 1 Lowercase, and 1 Number.' });
// }

// ২. সরাসরি Google (Gmail) দিয়ে ভেরিফায়েড লগইন / অ্যাকাউন্ট তৈরি করার রাউট
router.post('/google-login', async (req, res) => {
  const { credential } = req.body;
  try {
    if (!credential) {
      return res.status(400).json({ message: 'No Google token received from frontend.' });
    }
    if (!process.env.GOOGLE_CLIENT_ID) {
      return res.status(500).json({ message: 'GOOGLE_CLIENT_ID is missing in server .env file!' });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const cleanEmail = payload.email.toLowerCase().trim();

    let user = await User.findOne({ email: cleanEmail });

    if (!user) {
      const randomPassword = Math.random().toString(36).slice(-8) + 'Aa1!';
      user = await User.create({
        name: payload.name || cleanEmail.split('@'),
        email: cleanEmail,
        password: randomPassword,
      });
    }

    const newSessionId = Date.now().toString() + Math.random().toString(36).substring(2);
    user.activeSessionId = newSessionId;
    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id, newSessionId),
    });
  } catch (error) {
    console.error('Google Login Error:', error.message);
    res.status(401).json({ message: 'Google Error: ' + error.message });
  }
});


// ১. রেজিস্ট্রেশনের আগে জিমেইলে ৬ সংখ্যার OTP কোড পাঠানো
// @route POST /api/users/send-otp
router.post("/send-otp", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please fill in all fields first." });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long." });
    }

    const cleanEmail = String(email).toLowerCase().trim();

    const userExists = await User.findOne({ email: cleanEmail });
    if (userExists) {
      return res
        .status(400)
        .json({ message: "This email is already registered! Please login." });
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    otpStore.set(cleanEmail, {
      name: String(name).trim(),
      email: cleanEmail,
      password,
      otp: otpCode,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });

    await transporter.sendMail({
      from: `"GlobalShop.com Security" <${process.env.EMAIL_USER}>`,
      to: cleanEmail,
      subject: `${otpCode} is your GlobalShop.com Verification Code`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 25px; border: 1px solid #e2e8f0; border-radius: 16px;">
          <h2 style="color: #0f172a; margin-bottom: 8px;">Verify Your Email Address</h2>
          <p style="color: #475569; font-size: 14px;">Hi <strong>${name}</strong>, use the 6-digit verification code below to complete your GlobalShop.com registration:</p>
          <div style="background: #f0fdf4; border: 1px dashed #10b981; padding: 16px; text-align: center; border-radius: 12px; margin: 20px 0;">
            <span style="font-size: 32px; font-weight: 900; letter-spacing: 6px; color: #059669;">${otpCode}</span>
          </div>
          <p style="color: #64748b; font-size: 12px;">This code will expire in 10 minutes. If you did not request this, please ignore this email.</p>
        </div>
      `,
    });

    res.json({ message: `✅ 6-digit verification code sent to ${cleanEmail}` });
  } catch (error) {
    console.error("Send OTP Error:", error);
    res.status(500).json({
      message: "Failed to send verification email. Please check server email config.",
    });
  }
});
// ২. OTP যাচাই করে নতুন ইউজার রেজিস্টার করা
// @route POST /api/users/verify-otp
router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;
  try {
    if (!email || !otp) {
      return res
        .status(400)
        .json({ message: "Email and OTP code are required." });
    }

    const cleanEmail = String(email).toLowerCase().trim();
    const record = otpStore.get(cleanEmail);

    if (!record) {
      return res.status(400).json({
        message: "OTP expired or not found. Please request a new code.",
      });
    }

    if (Date.now() > record.expiresAt) {
      otpStore.delete(cleanEmail);
      return res
        .status(400)
        .json({ message: "OTP has expired. Please request a new code." });
    }

    if (record.otp !== String(otp).trim()) {
      return res.status(400).json({ message: "Invalid verification code!" });
    }

    const userExists = await User.findOne({ email: cleanEmail });
    if (userExists) {
      otpStore.delete(cleanEmail);
      return res.status(400).json({ message: "User already exists!" });
    }

    const user = await User.create({
      name: record.name,
      email: record.email,
      password: record.password,
    });

    otpStore.delete(cleanEmail);

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "Invalid user data received" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "Verification error" });
  }
});

// @desc Register a new user (Direct registration fallback)
// @route POST /api/users/register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    const cleanEmail = String(email).toLowerCase().trim();
    const userExists = await User.findOne({ email: cleanEmail });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      name: String(name).trim(),
      email: cleanEmail,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "Invalid user data received" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "Server register error" });
  }
});

// @desc Auth user & get token (Login)
// @route POST /api/users/login
// Login রাউট
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: (email || '').toLowerCase().trim() });
    if (user && (await user.matchPassword(password))) {
      // প্রতিবার লগইনে নতুন ইউনিক সেশন আইডি তৈরি ও সেভ করা হচ্ছে
      const newSessionId = Date.now().toString() + Math.random().toString(36).substring(2);
      user.activeSessionId = newSessionId;
      await user.save();

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id, newSessionId)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// @desc Get logged-in user profile & verification status
// @route GET /api/users/profile
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// @desc Submit KYC / NID profile verification (Status becomes 'pending')
// @route PUT /api/users/verify-profile
router.put("/verify-profile", protect, async (req, res) => {
  const {
    documentType,
    name,
    email,
    phone,
    address,
    waReverseCode,
    zipCode,
    country,
    nidNumber,
    nidImage,
    nidBackImage,
    telegram,
    tgReverseCode,
  } = req.body;

  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.isProfileLocked && user.kycStatus !== "rejected") {
      return res.status(403).json({ message: "Profile is already locked!" });
    }

    const cleanId = String(nidNumber || "").trim().toUpperCase();
    if (cleanId.length < 6) {
      return res.status(400).json({
        message: "Please enter a valid Document Number (minimum 6 characters).",
      });
    }

    if (!nidImage) {
      return res.status(400).json({
        message: "Please upload or capture the Front Photo of your document.",
      });
    }

    if (email) {
      const cleanNewEmail = String(email).toLowerCase().trim();
      if (cleanNewEmail !== user.email) {
        const emailTaken = await User.findOne({ email: cleanNewEmail });
        if (emailTaken) {
          return res
            .status(400)
            .json({ message: "This email is already used by another account." });
        }
        user.email = cleanNewEmail;
      }
    }

    user.documentType = documentType || "NID";
    user.name = name ? String(name).trim() : user.name;
    user.phone = phone;
    if (address !== undefined) user.address = address;
    if (zipCode !== undefined) user.zipCode = zipCode;
    user.country = country;
    user.nidNumber = cleanId;
    user.nidImage = nidImage;
    user.nidBackImage = nidBackImage || "";
    user.isProfileLocked = true;
    user.kycStatus = "pending";
    user.waReverseCode = waReverseCode || "";
    user.telegram = telegram || "";
    user.tgReverseCode = tgReverseCode || "";

    const updatedUser = await user.save();
    const userResponse = updatedUser.toObject();
    delete userResponse.password;

    res.json(userResponse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc Admin: Get all users KYC info
// @route GET /api/users/all-kyc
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

// @desc Admin: Approve or Reject user KYC
// @route PUT /api/users/kyc-action/:id
router.put("/kyc-action/:id", protect, admin, async (req, res) => {
  const { action } = req.body;
  try {
    if (!["verified", "rejected"].includes(action)) {
      return res.status(400).json({ message: "Invalid action status" });
    }

    const updateData = {
      kycStatus: action,
      isProfileLocked: action === "verified",
    };

    if (action === "rejected") {
      updateData.waReverseCode = "";
      updateData.tgReverseCode = "";
    }

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    ).select("-password");

    if (!updated) return res.status(404).json({ message: "User not found" });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
