# 🚀 GobalShop.com — Enterprise Web, App & Digital Asset Studio

**GobalShop.com** is a live, cloud-hosted, full-stack digital engineering agency and commercial digital asset marketplace built on the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Designed with an **International Light Enterprise UI**, it delivers custom web/mobile software engineering, 24/7 server maintenance, and instant-download commercial source codes & UI/UX kits.

---

## ✨ Complete Platform Architecture & Features

### 1. 🎨 International Light Enterprise UI & Global UX
- **Light & Soft-Slate SaaS Theme:** Clean international design across Navbar (`Owner` / `Admin` / `Customer` badges + active order count badge), Hero Studio, Services (with 4-step workflow, trust badges, and merged default + custom database services), Verified Global Client Testimonials, Pre-Sale FAQ Accordion, Custom 404 Page, and Minimal Footer.
- **Custom Enterprise Modals & Toasts (`ConfirmModal.jsx` & `ToastNotification.jsx`):** Replaces native browser `alert()` and `confirm()` dialogs with branded modals and animated toast notifications.
- **Direct Official WhatsApp & Telegram (`contactLinks.js` & `SocialIcons.jsx`):** One-click `https://wa.me` and `https://t.me` links (including order-specific `Ask Update` links).

### 2. 🛡️ Enterprise Security, Gmail Webhook & Storage Optimization
- **Application Firewall & Smart CORS (`securityFirewall.js` & `server.js`):** Protects APIs against brute-force attacks, DDoS spam, NoSQL/XSS injections, and malicious bots while permitting verified Vercel origins and SSLCommerz payment callbacks.
- **Google OAuth 2.0 & HTTPS Gmail OTP (`sendEmail.js` & `userRoutes.js`):** Instant Google Sign-In, 6-Digit Gmail OTP Registration, **Forgot & Reset Password** OTP recovery via Google Apps Script HTTPS Webhook (with Nodemailer local fallback), and single-device session locking.
- **MongoDB Auto-Cleanup & Junk Cleaner (`Order.js`, `Message.js`, `paymentRoutes.js`):** Automated TTL indexes purge abandoned unpaid orders (24h), cancelled orders (7d), and old chats (30d), paired with a 5MB payload cap and an Owner **One-Click Storage Optimizer**.

### 3. 👑 Executive Admin, Owner & Customer Command Center
- **Sticky Left Sidebar & Live Badges (`AdminTabNav.jsx`):** Real-time counters for pending orders, pending KYC reviews, and active Helpline chats, plus dedicated **Analytics & Sales** tab with Custom Date Range (`From → To`) charts and CSV/Excel exports.
- **Multi-Currency Checkout, Instant File Delivery & Reviews:** Supports `USD, EUR, GBP, CAD, AUD, BDT` via SSLCommerz, promo coupons, Optimistic UI status updates, print-ready **PDF Invoices**, **1-Click Source Code / Repo Delivery Links** (`deliveryLink`), verified buyer reviews (auto-locked after submission), and Owner review/rating moderation.
- **1-Step KYC & Live Helpline:** Supports NID, Passport, and Driving Licence with client-side image compression, rejection reason feedback, real-time Helpline chat, 24h TTL archive, and AI sentiment auto-rating.
---

## 📂 Complete Project Folder Structure

```text
root/
├── README.md
├── CLIENT_OVERVIEW.md
├── server/
│   ├── .env
│   ├── server.js
│   ├── middleware/ (authMiddleware.js, securityFirewall.js)
│   ├── models/ (User.js, Product.js, Order.js, Coupon.js, Message.js, SupportRating.js)
│   ├── routes/ (userRoutes.js, productRoutes.js, paymentRoutes.js, couponRoutes.js, chatRoutes.js)
│   └── utils/ (sendEmail.js)
└── client/
    ├── .env
    ├── vercel.json
    ├── index.html
    ├── public/ (logo.png, robots.txt, sitemap.xml, _redirects)
    └── src/
        ├── App.jsx, main.jsx
        ├── context/ (AppContext.jsx)
        ├── data/ (defaultServices.js, servicesData.js, digitalData.js, legalData.js, ourServicesData.js)
        ├── utils/ (api.js, contactLinks.js, checkoutHelper.js, analyticsHelper.js, exportCsvHelper.js, generateInvoice.js, useSeo.js)
        ├── components/ (Navbar, Footer, Hero, SocialIcons, ToastNotification, ConfirmModal, FaqSection, ServiceWorkflowSection, ServiceCheckoutBox, AdminTabNav, AdminAnalyticsPanel, AdminOrdersList, AdminProducts, AdminCoupons, AdminBanners, AdminReviews, AdminKycList, AdminHelplineChat, AdminOwnerPanel, LiveHelplineChat, analytics/, checkout/, chat/, home/, kyc/, orders/, owner/, profile/)
        └── pages/ (Services, ServiceDetails, DigitalProducts, DigitalProductDetails, AboutUs, CartAndCheckout, OrderTracking, UserProfile, AdminDashboard, LegalPage, ServiceOverviewPage, Login, Register, ForgotPassword, NotFound)
```

---

## ⚙️ Production & Cloud Environment Setup (24/7 Live Hosting)

### 1. Backend Environment (`server/.env`)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OWNER_EMAIL=your_master_owner_email@gmail.com
GOOGLE_CLIENT_ID=your_google_oauth_client_https://googleusercontent.com
GMAIL_WEBHOOK_URL=https://google.com
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_16_digit_google_app_password
STORE_ID=your_sslcommerz_store_id
STORE_PASSWD=your_sslcommerz_store_password
IS_LIVE=false
BACKEND_URL=https://onrender.com
FRONTEND_URL=https://vercel.app
```

### 2. Frontend Environment (`client/.env`)
```env
VITE_API_URL=https://onrender.com
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_https://googleusercontent.com
```
---

## 📱 Mobile App Architecture & Build Guide (Capacitor Android/iOS)

This repository includes a native mobile app wrapper configured via **Capacitor (`com.gobalshop.app`)** inside `client/android/`, connected directly to the live Render backend (`https://onrender.com`).

### 1. Key Mobile App Files & Plugins
- **Config:** `client/capacitor.config.json` (`appId: "com.gobalshop.app"`, `appName: "GobalShop"`, `webDir: "dist"`).
- **Native Google Sign-In:** Uses `@capgo/capacitor-social-login` inside `client/src/pages/Login.jsx` (automatically switches between Web OAuth and Native Mobile Google Sign-In via `Capacitor.isNativePlatform()`).
- **API & Auto-Logout:** `client/src/utils/api.js` enforces the live Render `/api` endpoint and auto-clears expired `401` tokens.
- **CORS Allowed Mobile Origins (`server/server.js`):** `http://localhost`, `https://localhost`, `capacitor://localhost`.

### 2. How to Rebuild `.apk` After Any Code Change
Whenever frontend (`client/src/`) code is updated, run these commands inside `client/` and rebuild in **Android Studio**:
```bash
cd client
npm run build
npx cap sync android
```
Then open `client/android` in **Android Studio** → click **Build → Generate App Bundles or APKs → Generate APKs** → locate output at `client/android/app/build/outputs/apk/debug/app-debug.apk`.

---

## 🌍 Custom Domain & 24/7 Free Hosting Checklist (No Paid Hosting Needed)
1. **Domain DNS & Vercel:** Add custom domain in **Vercel → Settings → Domains** and point `A` (`76.76.21.21`) & `CNAME` (`https://vercel-dns.com`) records from domain registrar.
2. **Backend & OAuth:** Update `FRONTEND_URL` in Render, add custom domain to `allowedOrigins` in `server/server.js`, and add domain to **Google Cloud Console → Authorized JavaScript origins**.
3. **Keep Render Awake 24/7:** Add `https://onrender.com` to **UptimeRobot** (5-minute ping) so the free backend never sleeps.
