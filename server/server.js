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
const allowedOrigins = [
  "http://localhost:5173",
  "https://vercel.app",
  process.env.FRONTEND_URL,
].filter(Boolean);

// পেমেন্ট গেটওয়ে (SSLCommerz) কলব্যাক ও সাধারণ ফ্রন্টএন্ড রিকোয়েস্টের জন্য স্মার্ট CORS
app.use((req, res, next) => {
  // SSLCommerz পেমেন্ট সাকসেস, ফেইল, ক্যান্সেল ও IPN কলব্যাকের জন্য CORS উন্মুক্ত রাখা হলো
  if (
    req.path.startsWith("/api/payments/ssl-") ||
    req.path === "/api/payments/ipn"
  ) {
    return cors({ origin: true, credentials: true })(req, res, next);
  }

  // বাকি সব API রাউটের জন্য কঠোর CORS ফায়ারওয়াল চালু থাকবে
  return cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("🛡️ Blocked by CORS Firewall"));
      }
    },
    credentials: true,
  })(req, res, next);
});
// ২. বডি পার্সার (50MB লিমিট)
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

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
