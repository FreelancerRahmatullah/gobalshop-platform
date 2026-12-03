# 🚀 GobalShop.com — Enterprise Web, App & Digital Asset Studio

**GobalShop.com** is a production-ready, full-stack digital engineering agency and commercial digital asset marketplace built on the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Designed with an **International Light Enterprise UI**, it delivers custom web/mobile software engineering, 24/7 server maintenance, and instant-download commercial source codes & UI/UX kits.

---

## ✨ Complete Platform Architecture & Features

### 1. 🎨 International Light Enterprise UI & Global UX
- **Light & Soft-Slate SaaS Theme:** Clean international design across Navbar (`Owner` / `Admin` / `Customer` badges), Hero Studio, Home Trust Banner, and Minimal Footer.
- **100% Responsive:** Mobile Hamburger Menu, touch-scrollable admin tabs, and adaptive grids for phone, tablet, and desktop.
- **Global Toast Notifications (`ToastNotification.jsx`):** Container-aligned animated toasts replacing browser `alert()` popups.
- **Direct Official WhatsApp & Telegram (`contactLinks.js` & `SocialIcons.jsx`):** One-click `https://wa.me` and `https://t.me` links with official vector SVG icons.

### 2. 🛡️ Enterprise Security & Authentication
- **Custom Application Firewall (`securityFirewall.js`):** Protects against DDoS/spam rate-limiting, Brute-Force attacks, NoSQL Injection, XSS, and malicious scanner bots.
- **Tab-Isolated Single-Device Session:** Uses `sessionStorage` + server `activeSessionId` lock so logging in elsewhere invalidates old sessions.
- **Google OAuth 2.0 & 6-Digit Gmail OTP:** Instant Google Sign-In, 2-step Gmail OTP registration (`Register.jsx`), **Forgot Password** OTP recovery (`ForgotPassword.jsx`), and strong password rules.

### 3. 👑 Executive Admin & Owner Command Center
- **Sticky Left Sidebar & Live Badges (`AdminTabNav.jsx`):** Real-time counters for pending orders, pending KYC reviews, and active Helpline chats.
- **Executive Financial Analytics (`AdminAnalyticsPanel.jsx`):** Live KPI cards, Smooth SVG Area Chart, 6-Month Revenue Bars, **Custom Date Range Filter (`From → To`)**, and **One-Click Excel / CSV Export (`exportCsvHelper.js`)**.
- **Role-Based Governance:** Master **Site Owner** (`isOwner`) appoints/revokes **Sub-Admins** (`isAdmin`); staff accounts redirect away from `/cart` and `/orders`.
### 4. 💳 Multi-Currency Checkout, Coupons & Orders
- **SSLCommerz Multi-Currency & Promo Engine:** Supports `USD ($)`, `EUR (€)`, `GBP (£)`, `CAD (C$)`, `AUD (A$)`, and `BDT (৳)` with discount promo codes (`AdminCoupons.jsx`), optional delivery notes, and automated Gmail alerts (`sendEmail.js`).
- **Compact Order Management & PDF Invoices (`AdminOrdersList.jsx` & `OrderTracking.jsx`):** Status filter tabs with live counts, pagination, customer cancellation lock for `Pending` orders, print-ready **PDF Invoices**, and **Verified Buyer Reviews**.

### 5. 🪪 Streamlined KYC Verification & Rejection Feedback
- **1-Step Identity Submission (`UserProfile.jsx` & `ProfileVerifyForm.jsx`):** Supports `NID`, `Passport`, and `Driving Licence` (Front & Back upload/camera) with a 195+ country selector.
- **Admin Inspection & Rejection Reason (`AdminKycCard.jsx`):** Full-screen ID zoom lightbox, 1-click WhatsApp/Telegram verification links, custom **Rejection Reason Comments** shown on the customer's profile & email, and masked **Verified Identity Certificate (`VerifiedStatusCard.jsx`)**.

### 6. 💬 Live Helpline, 24h Archive & Technical SEO
- **Real-Time Support Chat:** Text, emojis, and image/file sharing (`Base64`), 24-hour MongoDB TTL closed chat archive, inline star ratings, and AI sentiment auto-rating (`🤖 Auto Rating`).
- **Full Technical & Dynamic SEO:** Global meta tags, Open Graph, JSON-LD Schema (`index.html`), dynamic route SEO (`useSeo.js`), `robots.txt`, `sitemap.xml`, and SPA `_redirects`.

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
    ├── index.html
    ├── public/ (logo.png, robots.txt, sitemap.xml, _redirects)
    └── src/
        ├── App.jsx, main.jsx
        ├── context/ (AppContext.jsx)
        ├── utils/ (api.js, contactLinks.js, analyticsHelper.js, exportCsvHelper.js, generateInvoice.js, useSeo.js)
        ├── components/ (Navbar, Footer, Hero, SocialIcons, ToastNotification, AdminTabNav, AdminAnalyticsPanel, AdminOrdersList, AdminProducts, AdminCoupons, AdminBanners, AdminReviews, AdminKycList, AdminHelplineChat, AdminOwnerPanel, LiveHelplineChat, analytics/, checkout/, chat/, home/, kyc/, orders/, profile/)
        └── pages/ (Services, ServiceDetails, DigitalProducts, DigitalProductDetails, AboutUs, CartAndCheckout, OrderTracking, UserProfile, AdminDashboard, LegalPage, ServiceOverviewPage, Login, Register, ForgotPassword)
```
---

## ⚙️ Production & Cloud Deployment Guide (24/7 Live Hosting)

Once deployed to cloud servers, the website runs **24/7 globally even when your personal PC/laptop is turned off**.

### 1. Backend Environment (`server/.env`)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OWNER_EMAIL=your_master_owner_email@gmail.com
GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_16_digit_google_app_password
STORE_ID=your_sslcommerz_store_id
STORE_PASSWD=your_sslcommerz_store_password
IS_LIVE=false
BACKEND_URL=https://your-backend-service.onrender.com
FRONTEND_URL=https://your-frontend-domain.vercel.app
```

### 2. Frontend Environment (`client/.env`)
```env
VITE_API_URL=https://your-backend-service.onrender.com/api
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
```

### Complete Data Files & Backend API Map (Add-on Reference)

- **Frontend Static & Legal Data (`client/src/data/`):**
  - `defaultServices.js`, `servicesData.js`, `digitalData.js`, `legalData.js`, `ourServicesData.js`
- **Core Backend API Endpoints (`server/routes/`):**
  - `/api/users` — Register (Gmail OTP), Login, Google OAuth, Forgot/Reset Password OTP, Profile & KYC Submit, Admin KYC Approve/Reject with Reason, Owner Admin Role Management.
  - `/api/products` — CRUD for Services & Commercial Digital Products, Verified Buyer Reviews.
  - `/api/payments` — Multi-Currency `SSLCommerz` Init/Success/Fail/Cancel, COD Order Creation, Order Status Updates (`Pending`, `Processing`, `Delivered`, `Cancelled`) with Auto-Email.
  - `/api/coupons` — Admin Promo Coupon CRUD & Customer Checkout Validation.
  - `/api/chat` — Customer-Admin Real-Time Helpline Messaging, 24h TTL Closed Archive, Star Rating & AI Sentiment Auto-Rating.
- **Key Dependencies:**
  - **Backend:** `express`, `mongoose`, `dotenv`, `cors`, `bcryptjs`, `jsonwebtoken`, `nodemailer`, `google-auth-library`, `sslcommerz-lts`
  - **Frontend:** `react`, `react-router-dom`, `axios`, `lucide-react`, `@react-oauth/google`, `tailwindcss`


### 3. Deployment Steps
1. **Push to GitHub:** Upload the entire project (`server/` and `client/`) to a GitHub repository.
2. **Deploy Backend on Render:** Create a **Web Service**, set root directory to `server`, build command `npm install`, start command `node server.js`, and add all `server/.env` variables.
3. **Deploy Frontend on Vercel:** Import the repo, set root directory to `client`, build command `npm run build`, output directory `dist`, and add `client/.env` variables.
4. **Update OAuth & CORS:** Add your live Vercel/custom domain to Google Cloud Console **Authorized JavaScript Origins** and `server.js` `allowedOrigins`.
