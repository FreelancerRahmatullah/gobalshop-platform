# 🚀 GobalShop.com — Enterprise Web, App & Digital Asset Studio

**GobalShop.com** is a live, cloud-deployed, full-stack digital engineering agency and commercial software marketplace built on the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Designed with an **International Light Enterprise UI**, it delivers custom web/mobile software engineering, 24/7 server care, and instant-download commercial source codes & UI/UX kits.

---

## ✨ Complete Platform Architecture & Features

### 1. 🎨 International Light Enterprise UI & Global UX
- **Light & Soft-Slate SaaS Theme:** Clean international design across Navbar (`Owner` / `Admin` / `Customer` badges + active order counter), Hero Studio, Services, Digital Products, Pre-Sale FAQ Accordion (`FaqSection.jsx`), Custom 404 Page (`NotFound.jsx`), and Minimal Footer.
- **100% Responsive:** Mobile Hamburger Menu, touch-scrollable admin tabs, and adaptive grids for mobile, tablet, and desktop.
- **Global Toast Notifications (`ToastNotification.jsx`):** Container-aligned animated toasts replacing native browser `alert()` popups.
- **Direct Official WhatsApp & Telegram (`contactLinks.js` & `SocialIcons.jsx`):** One-click `https://wa.me` and `https://t.me` links with official vector SVG icons across Hero, Services, Footer, FAQ, and Order Cards (`Ask Update`).

### 2. 🛡️ Enterprise Security Firewall & Authentication
- **Custom Application Firewall & Smart CORS (`securityFirewall.js` & `server.js`):** Protects against DDoS/spam rate-limiting, Brute-Force attacks, NoSQL/XSS injections, and scanner bots while supporting Vercel domains and SSLCommerz payment callbacks.
- **Tab-Isolated Single-Device Session:** Uses `sessionStorage` + server `activeSessionId` lock so logging in elsewhere invalidates old sessions.
- **Google OAuth 2.0 & 6-Digit Gmail OTP:** Instant Google Sign-In, 2-step Gmail OTP registration (`Register.jsx`), **Forgot Password** OTP recovery (`ForgotPassword.jsx`), and strong password rules.

### 3. 👑 Executive Admin & Owner Command Center
- **Sticky Left Sidebar & Live Badges (`AdminTabNav.jsx`):** Real-time counters for pending orders, pending KYC reviews, and active Helpline chats, plus a dedicated **Analytics & Sales** tab.
- **Executive Financial Analytics (`AdminAnalyticsPanel.jsx`):** Live KPI cards, Smooth SVG Area Chart, 6-Month Revenue Bars, **Custom Date Range Filter (`From → To`)**, and **One-Click Excel / CSV Export (`exportCsvHelper.js`)**.
- **Role Governance & Review Moderation (`AdminOwnerPanel.jsx`):** Master **Site Owner** (`isOwner`) appoints/revokes **Sub-Admins** (`isAdmin`) and deletes unwanted product reviews or support ratings with automatic rating recalculation.
### 4. 💳 Multi-Currency Checkout, Coupons & Instant Delivery
- **SSLCommerz Multi-Currency & Promo Engine:** Supports `USD ($)`, `EUR (€)`, `GBP (£)`, `CAD (C$)`, `AUD (A$)`, and `BDT (৳)` with discount promo codes (`AdminCoupons.jsx`), optional delivery notes, and non-blocking automated Gmail notifications (`sendEmail.js`).
- **Optimistic UI Order Tracking & File Delivery (`AdminOrdersList.jsx` & `OrderTracking.jsx`):** Instant status switching without page reloads, order search bar, status filter tabs (`All`, `Pending`, `Processing`, `Delivered`, `Cancelled`) with live counts, customer pending-order cancellation (`PUT /my-orders/:id/cancel`), print-ready **PDF Invoices**, **Verified Buyer Reviews**, and **1-Click Source Code / Repo Delivery Links (`deliveryLink` → `📦 Download Files`)**.

### 5. 🪪 Streamlined KYC Verification & Rejection Feedback
- **1-Step Identity Submission (`UserProfile.jsx` & `ProfileVerifyForm.jsx`):** Supports `NID`, `Passport`, and `Driving Licence` (with client-side image compression in `DocumentPhotoCapture.jsx`) and a 195+ country selector.
- **Admin Inspection & Rejection Reason (`AdminKycCard.jsx`):** Full-screen ID zoom lightbox, 1-click WhatsApp/Telegram verification links, custom **Rejection Reason Comments** shown on the customer's profile & email, and masked **Verified Identity Certificate (`VerifiedStatusCard.jsx`)**.

### 6. 💬 Live Helpline, 24h Archive & Technical SEO
- **Real-Time Support Chat:** Text, emojis, and image/file sharing (`Base64`), 24-hour MongoDB TTL closed chat archive, inline star ratings, and AI sentiment auto-rating (`🤖 Auto Rating`).
- **Full Technical & Dynamic SEO:** Global meta tags, Open Graph, JSON-LD Schema (`index.html`), dynamic route SEO (`useSeo.js`), `robots.txt`, `sitemap.xml`, and Vercel SPA routing (`vercel.json`).

---

## 📂 Complete Project Folder Structure

```text
root/
├── README.md
├── CLIENT_OVERVIEW.md
├── .gitignore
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
    ├── vercel.json
    ├── public/ (logo.png, robots.txt, sitemap.xml, _redirects)
    └── src/
        ├── App.jsx, main.jsx
        ├── context/ (AppContext.jsx)
        ├── data/ (defaultServices.js, servicesData.js, digitalData.js, legalData.js, ourServicesData.js)
        ├── utils/ (api.js, contactLinks.js, analyticsHelper.js, exportCsvHelper.js, checkoutHelper.js, generateInvoice.js, useSeo.js)
        ├── components/ (Navbar, Footer, Hero, SocialIcons, ToastNotification, FaqSection, ServiceCheckoutBox, OwnerProductReviewsCard, OwnerSupportRatingsCard, AdminTabNav, AdminAnalyticsPanel, AdminOrdersList, AdminProducts, AdminCoupons, AdminBanners, AdminReviews, AdminKycList, AdminHelplineChat, AdminOwnerPanel, LiveHelplineChat, analytics/, checkout/, chat/, home/, kyc/, orders/, profile/)
        └── pages/ (Services, ServiceDetails, DigitalProducts, DigitalProductDetails, AboutUs, CartAndCheckout, OrderTracking, UserProfile, AdminDashboard, LegalPage, ServiceOverviewPage, NotFound, Login, Register, ForgotPassword)
```
