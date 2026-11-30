# 🚀 GobalShop.com — Full-Stack Web, App & Digital Asset Studio

**GobalShop.com** is a 100% digital software engineering agency and commercial digital asset platform built on the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Physical goods have been completely removed to focus exclusively on custom web/mobile development services, 24/7 server maintenance, and instant-download source codes/UI kits.

---

## ✨ Key Features & Architecture

### 1. 🔐 Advanced Authentication & Security
- **Direct Google (Gmail) OAuth 2.0 Sign-In:** Instant verified account creation and login via `@react-oauth/google` and `google-auth-library`.
- **Anti-Fake Gmail OTP Registration:** 2-step sign-up that sends a 6-digit verification code via Nodemailer before creating an account.
- **Live Hard Password Validator:** Real-time UI check enforcing 8+ characters, 1 Uppercase (`A-Z`), 1 Lowercase (`a-z`), and 1 Number (`0-9`).
- **Single-Device Active Session (Auto-Logout):** Logging in from a second browser/device generates a new `activeSessionId` and automatically logs out the previous session.

### 2. 🪪 Multi-Document KYC & Reverse OTP Verification
- **Supported Documents:** `NID`, `Passport`, and `Driving Licence` with **Front & Back** photo upload + live device camera capture (`capture="environment"`).
- **Zero-Cost Reverse OTP (Click-to-Chat):**
  - Users generate a 6-digit code (with 1-click copy) and send it directly from their registered number/username to Admin's WhatsApp (`+8801774060159`) and Telegram.
  - Submissions lock the profile (`Pending Admin Approval`). If rejected by Admin, codes reset with a warning banner so the user can re-verify.
- **Searchable Country Selector:** Dropdown with live search across 195+ countries, full address, and zip code.

### 3. 💳 Multi-Currency Checkout & Order Lifecycle
- **Multi-Currency SSLCommerz Gateway:** Customers can switch between `USD ($)`, `EUR (€)`, `GBP (£)`, `CAD (C$)`, `AUD (A$)`, and `BDT (৳)` with live conversion before checkout.
- **Order Locking & Protection:**
  - `Pending`: Customer can cancel the order; PDF Invoice is hidden.
  - `Processing`: Customer cancel option is permanently locked.
  - `Cancelled`: Locked in Admin Dashboard (`Cancelled by Customer`).
  - `Delivered`: Unlocks **Print-Ready PDF Invoice** download and **Verified Buyer Review** submission.

### 4. 🛠️ Admin Command Center (`/admin`)
- **Persistent Tab State:** Remembers the active admin tab (`sessionStorage`) across page refreshes.
- **Customer Orders:** Live search by Order ID, Product Name/ID, or Customer Name/Email; status management; PDF Invoice download (for `Delivered` orders).
- **Product Management:** Single-item CRUD for `Digital` assets and `Service` packages with URL or PC image upload.
- **Page Backgrounds & Hero Metrics:** Live editor for the Home Hero right-side `Core Tech Stack` card (7 live metrics) and 8 independent section background images.
- **KYC Verification Panel:** Full-screen Lightbox modal to inspect Front/Back ID photos, match `WA Code` & `TG Code`, view submission timestamps, and `Approve & Verify` or `Reject`.

---

## 📂 Project Folder Structure

```text
root/
├── README.md
├── server/
│   ├── .env
│   ├── server.js
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   └── routes/
│       ├── userRoutes.js
│       ├── productRoutes.js
│       └── paymentRoutes.js
│
└── client/
    ├── index.html
    ├── vite.config.js
    ├── public/
    │   └── logo.png
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── context/
        │   └── AppContext.jsx
        ├── utils/
        │   ├── api.js
        │   └── generateInvoice.js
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
        │   ├── AdminProducts.jsx
        │   ├── AdminProductForm.jsx
        │   ├── AdminBanners.jsx
        │   ├── AdminTechCardForm.jsx
        │   ├── AdminBackgroundGrid.jsx
        │   ├── AdminReviews.jsx
        │   ├── AdminKycList.jsx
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
            ├── Home.jsx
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
            └── Register.jsx
```

---

## ⚙️ Environment Variables & Setup

### 1. Backend Setup (`server/.env`)
Create a `.env` file inside `server/` with the following keys:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GOOGLE_CLIENT_ID=your_google_oauth_client_://googleusercontent.com
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_16_digit_google_app_password
STORE_ID=your_sslcommerz_store_id
STORE_PASSWD=your_sslcommerz_store_password
IS_LIVE=false
```

Run backend server:
```bash
cd server
npm install
npm run dev
```

### 2. Frontend Setup (`client/`)
Ensure `GOOGLE_CLIENT_ID` in `client/src/main.jsx` matches `server/.env`.

Run frontend development server:
```bash
cd client
npm install
npm run dev
```

---

## 📝 Guide for Future Updates
When requesting future modifications or new features in a new chat:
1. Upload this **`README.md`** file so the assistant understands all routes, schemas, and folder paths.
2. Paste or upload the specific target file (e.g., `AdminDashboard.jsx` or `userRoutes.js`) along with your requested change.
<<<<<<< HEAD
=======

>>>>>>> 0f31dcba8331dd5e27d9b909a64b366f802b8741

