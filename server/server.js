const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const {
  applySecurityFirewall,
  authBruteForceLimiter,
} = require("./middleware/securityFirewall");

dotenv.config();

// সরাসরি MongoDB ডাটাবেস কানেকশন (আলাদা config ফোল্ডারের প্রয়োজন নেই)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err.message));

const app = express();

app.set("trust proxy", 1);

// ১. হাই-সিকিউরিটি CORS
// ১. স্মার্ট ও নিরাপদ CORS কনফিগারেশন (Vercel ডোমেইন + SSLCommerz কলব্যাক সাপোর্ট)
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost",
  "https://localhost",
  "capacitor://localhost",
  "https://vercel.app",
  process.env.FRONTEND_URL,
].filter(Boolean);

const corsOptions = {
  origin: function (origin, callback) {
    // 1. Postman, সার্ভার-টু-সার্ভার বা SSLCommerz কলব্যাক (যেখানে origin থাকে না বা sslcommerz থেকে আসে)
    if (!origin || origin.includes("sslcommerz.com")) {
      return callback(null, true);
    }
    // 2. অনুমোদিত ডোমেইন বা যেকোনো *.vercel.app প্রিভিউ ডোমেইন অনুমোদন
    if (allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
      return callback(null, true);
    }
    return callback(new Error("🛡️ Blocked by CORS Firewall"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// ব্রাউজারের প্রি-ফ্লাইট (OPTIONS) ও সব API রিকোয়েস্টের জন্য CORS সক্রিয় করা হলো
app.use(cors(corsOptions));

// ২. বডি পার্সার (ডাটাবেস সুরক্ষায় 5MB লিমিট)
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ limit: "5mb", extended: true }));

// ৩. হাই-সিকিউরিটি ফায়ারওয়াল লেয়ার সক্রিয় করা হলো
applySecurityFirewall(app);

// ৪. লগইন ও OTP রাউটে ব্রুট-ফোর্স প্রোটেকশন
app.use("/api/users/login", authBruteForceLimiter);
app.use("/api/users/send-otp", authBruteForceLimiter);
app.use("/api/users/verify-register", authBruteForceLimiter);

// ৫. মূল API রাউটসমূহ
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/payments", require("./routes/paymentRoutes"));
app.use("/api/chat", require("./routes/chatRoutes"));
app.use("/api/coupons", require("./routes/couponRoutes"));

// ৬. নিরাপদ এরর হ্যান্ডলার
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🛡️ Secured Server & Firewall running on port ${PORT}`),
);
