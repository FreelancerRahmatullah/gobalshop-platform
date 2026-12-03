# 🚀 GobalShop.com — Enterprise Web, App & Digital Asset Studio

**GobalShop.com** is a production-ready, full-stack digital engineering agency and commercial digital asset platform built on the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Physical goods have been completely removed to focus exclusively on custom web/mobile software engineering, 24/7 server maintenance, and instant-download commercial source codes & UI/UX kits.

---

## ✨ Complete Platform Architecture & Features

### 1. 🛡️ Enterprise Security Firewall & Session Hardening
- **Custom Application Firewall (`securityFirewall.js`):** Protects APIs against DDoS/spam rate-limiting, Brute-Force login/OTP attacks, NoSQL Injection (`$gt`, `$ne`), XSS script injection, HTTP Parameter Pollution, and malicious scanner bots.
- **Tab-Isolated Single-Device Session:** Uses `sessionStorage` paired with server-side `activeSessionId` verification—logging in from another browser/device automatically invalidates the previous session, and opening a new browser tab starts a clean guest session.
- **Direct Google (Gmail) OAuth 2.0:** Instant verified account creation & sign-in via `@react-oauth/google` and `google-auth-library`.
- **Gmail 6-Digit OTP & Password Recovery:**
  - 2-step Gmail OTP verification during registration (`Register.jsx`).
  - Self-service **Forgot Password** (`ForgotPassword.jsx`) via 6-digit Gmail OTP recovery.
  - Live **Hard Password Validator** enforcing 8+ characters, Uppercase (`A-Z`), Lowercase (`a-z`), and Numbers (`0-9`).

### 2. 👑 Role-Based Access Control (Site Owner vs. Sub-Admins vs. Customers)
- **Site Owner (`isOwner: true`):** Master account configured via `OWNER_EMAIL`. Can promote or revoke Admins, monitor all Helpline support ratings, and control the entire platform.
- **Sub-Admins (`isAdmin: true`):** Appointed by the Owner with full operational authority over Orders, Products, Promo Coupons, Backgrounds, Reviews, KYC Verification, and Live Helpline.
- **Clean Role-Separated UI:** When Owner or Admin is logged in, customer-only controls (`Cart`, `My Orders`, floating `Helpline` widget, and customer KYC forms) are automatically hidden.

### 3. 📊 Real-Time Analytics, Promo Coupons & Order Lifecycle
- **Admin Analytics Dashboard (`AdminAnalyticsPanel.jsx`):** Live revenue cards for **Total Completed Sales**, **Today**, **Last 7 Days**, and **Last 30 Days**, status-wise amount breakdowns (`Delivered`, `Pending`, `Processing`, `Cancelled`), plus 7-day and 6-month visual bar charts.
- **Live Notification Badges (`AdminTabNav.jsx`):** Real-time counters on Admin tabs showing pending orders, pending KYC submissions, and active Helpline chats.
- **Promo & Coupon Engine (`AdminCoupons.jsx` & `CartAndCheckout.jsx`):** Admins can create percentage-based discount codes (`WELCOME10`, etc.) with custom expiry dates; customers apply them live at checkout.
- **Multi-Currency SSLCommerz & Automated Emails:** Supports `USD ($)`, `EUR (€)`, `GBP (£)`, `CAD (C$)`, `AUD (A$)`, and `BDT (৳)` with automated Gmail notifications (`sendEmail.js`) on order creation, delivery, and KYC approval/rejection.
- **Order Protection & PDF Invoices:** Customers can cancel only while `Pending`; `Cancelled` orders lock in the Admin Panel; `Delivered` orders unlock print-ready **PDF Invoices** (`generateInvoice.js`) and **Verified Buyer Reviews**.

### 4. 💬 Enterprise Live Helpline, 24h Archive & Smart Sentiment Rating
- **Real-Time Support Chat:** Customers and Admins exchange text, quick emojis, and image/file attachments (`Base64`), displaying the active Admin's real name.
- **Active vs. Closed (24h Read-Only Archive):** Closing or rating a chat clears the customer's view for fresh future sessions while moving the conversation to the Admin's **Closed (24h)** read-only archive (auto-deleted from MongoDB after 24 hours via TTL index).
- **Manual & AI Sentiment Auto-Rating:** Admins can send an inline **Rating Request Card**; if the customer closes without rating, the backend analyzes conversation sentiment and logs an **`🤖 Auto Rating`** in the permanent **Live Helpline Ratings** audit panel.

### 5. 🪪 Multi-Document KYC & Reverse WhatsApp/Telegram OTP
- **Identity Verification:** Supports `NID`, `Passport`, and `Driving Licence` with Front & Back file upload + live device camera capture (`capture="environment"`), plus a searchable 195+ country selector.
- **Zero-Cost Reverse OTP (Click-to-Chat):** Generates 6-digit codes (with 1-click copy) sent directly from the customer's registered WhatsApp (`+8801774060159`) and Telegram to Admin for manual verification.

### 6. 🔍 Full Technical & Dynamic On-Page SEO
- **Global Meta, Open Graph & JSON-LD Schema (`client/index.html`):** Rich link previews for Google, Facebook, WhatsApp, and LinkedIn.
- **Dynamic Page SEO Hook (`useSeo.js`):** Automatically updates `<title>`, `<meta name="description">`, keywords, and canonical URLs across all public and detail routes.
- **Search Engine Crawling (`robots.txt`, `sitemap.xml`, `_redirects`):** Blocks private routes (`/admin`, `/profile`, `/orders`, `/cart`), indexes public pages, and prevents SPA refresh 404 errors.

---

## 📂 Complete Project Folder Structure

```text
root/
├── README.md
├── server/
│   ├── .env
│   ├── server.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── securityFirewall.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   ├── Coupon.js
│   │   ├── Message.js
│   │   └── SupportRating.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── productRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── couponRoutes.js
│   │   └── chatRoutes.js
│   └── utils/
│       └── sendEmail.js
│
└── client/
    ├── .env
    ├── index.html
    ├── vite.config.js
    ├── public/
    │   ├── logo.png
    │   ├── robots.txt
    │   ├── sitemap.xml
    │   └── _redirects
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── context/
        │   └── AppContext.jsx
        ├── utils/
        │   ├── api.js
        │   ├── generateInvoice.js
        │   └── useSeo.js
        ├── data/
        │   ├── defaultServices.js
        │   ├── servicesData.js
        │   ├── digitalData.js
        │   ├── legalData.js
        │   └── ourServicesData.js
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── Hero.jsx
        │   ├── ProductGrid.jsx
        │   ├── ProductReviews.jsx
        │   ├── LiveHelplineChat.jsx
        │   ├── AdminTabNav.jsx
        │   ├── AdminAnalyticsPanel.jsx
        │   ├── AdminProducts.jsx
        │   ├── AdminProductForm.jsx
        │   ├── AdminCoupons.jsx
        │   ├── AdminBanners.jsx
        │   ├── AdminTechCardForm.jsx
        │   ├── AdminBackgroundGrid.jsx
        │   ├── AdminReviews.jsx
        │   ├── AdminKycList.jsx
        │   ├── AdminHelplineChat.jsx
        │   ├── AdminOwnerPanel.jsx
        │   ├── analytics/
        │   │   ├── AnalyticsSummaryCards.jsx
        │   │   └── AnalyticsCharts.jsx
        │   ├── chat/
        │   │   ├── HelplineMessages.jsx
        │   │   ├── HelplineInputBar.jsx
        │   │   ├── AdminChatThreadView.jsx
        │   │   └── AdminChatReplyBar.jsx
        │   ├── home/
        │   │   ├── HomeServicesSection.jsx
        │   │   ├── HomeDigitalSection.jsx
        │   │   └── HomeTrustBanner.jsx
        │   ├── orders/
        │   │   ├── OrderCard.jsx
        │   │   └── OrderReviewForm.jsx
        │   └── profile/
        │       ├── ProfileHeader.jsx
        │       ├── ProfileVerifyForm.jsx
        │       ├── WhatsAppVerifyInput.jsx
        │       ├── TelegramVerifyInput.jsx
        │       ├── DocumentPhotoCapture.jsx
        │       └── CountrySelect.jsx
        └── pages/
            ├── Services.jsx
            ├── ServiceDetails.jsx
            ├── DigitalProducts.jsx
            ├── DigitalProductDetails.jsx
            ├── AboutUs.jsx
            ├── CartAndCheckout.jsx
            ├── OrderTracking.jsx
            ├── UserProfile.jsx
            ├── AdminDashboard.jsx
            ├── LegalPage.jsx
            ├── ServiceOverviewPage.jsx
            ├── Login.jsx
            ├── Register.jsx
            └── ForgotPassword.jsx
```

---

## ⚙️ Production & Local Environment Setup

### 1. Backend Environment (`server/.env`)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OWNER_EMAIL=your_master_owner_email@gmail.com
GOOGLE_CLIENT_ID=your_google_oauth_client_://googleusercontent.com
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_16_digit_google_app_password
STORE_ID=your_sslcommerz_store_id
STORE_PASSWD=your_sslcommerz_store_password
IS_LIVE=false
BACKEND_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173
```

### 2. Frontend Environment (`client/.env`)
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_://googleusercontent.com
```

### 3. Build & Run Commands
```bash
# Backend
cd server && npm install && npm run dev

# Frontend Development
cd client && npm install && npm run dev

# Frontend Production Build
cd client && npm run build
```

---

## 📝 Guide for Future Updates
1. Upload this **`README.md`** file in any future chat session so the assistant immediately understands the complete architecture, database schemas, and security rules.
2. Provide the specific file you wish to modify alongside your instructions.
