const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const hpp = require('hpp');

// ১. গ্লোবাল API ফায়ারওয়াল লিমিটার (১৫ মিনিটে সর্বোচ্চ ২০০০ রিকোয়েস্ট, যাতে লাইভ চ্যাটে ব্লক না হয়)
const globalApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 2000,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.originalUrl.startsWith('/api/chat'), // লাইভ হেল্পলাইন চ্যাট ফায়ারওয়াল লিমিট থেকে মুক্ত থাকবে
  message: {
    message: '🛡️ Firewall Alert: Too many requests from this IP. Please try again after 15 minutes.'
  }
});

// ২. স্ট্রিক্ট অথেনটিকেশন ফায়ারওয়াল (লগইন ও OTP হ্যাকিং প্রতিরোধে ১৫ মিনিটে সর্বোচ্চ ২৫ বার চেষ্টা)
const authBruteForceLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: '🚨 Security Lock: Too many login/OTP attempts! Try again after 15 minutes.'
  }
});

// ৩. হ্যাকার বট ও সন্দেহজনক পেলোড ব্লকার
const botAndPayloadGuard = (req, res, next) => {
  const userAgent = (req.headers['user-agent'] || '').toLowerCase();
  const blockedAgents = ['sqlmap', 'nikto', 'nmap', 'masscan', 'zgrab', 'curl/'];

  if (blockedAgents.some((bot) => userAgent.includes(bot))) {
    return res.status(403).json({ message: '🛡️ Access Denied by GobalShop Security Firewall.' });
  }
  next();
};

// ৪. Express 5 & Node v24 কম্প্যাটিবল NoSQL Injection ও XSS স্যানিটাইজার
const sanitizeObject = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;
  for (const key of Object.keys(obj)) {
    if (key.startsWith('$') || key.includes('.')) {
      delete obj[key];
      continue;
    }
    const val = obj[key];
    if (typeof val === 'string') {
      obj[key] = val.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    } else if (typeof val === 'object') {
      sanitizeObject(val);
    }
  }
};

const modernPayloadSanitizer = (req, res, next) => {
  if (req.body) sanitizeObject(req.body);
  if (req.params) sanitizeObject(req.params);
  next();
};

const applySecurityFirewall = (app) => {
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' }
    })
  );

  app.use(botAndPayloadGuard);
  app.use(modernPayloadSanitizer);
  app.use(hpp());
  app.use('/api', globalApiLimiter);
};

module.exports = { applySecurityFirewall, authBruteForceLimiter };
