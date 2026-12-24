<div align="center">

# 🌐 GobalShop.com — Full-Stack Web & Native Mobile Commerce Ecosystem

**An Enterprise-Grade MERN Stack Digital Marketplace, SaaS Agency Platform & Companion Native Android Application**

[![Live Demo](https://shields.io)](https://vercel.app)
[![Backend API](https://shields.io)](https://onrender.com)
[![Android App](https://shields.io)](#cross-platform-mobile-app-architecture)
[![Security](https://shields.io)](#enterprise-security--authentication)

[Explore Live Platform](https://vercel.app) • [System Architecture](#system-architecture) • [Core Capabilities](#core-platform-capabilities) • [Quick Start](#local-development-setup)

</div>

---

## 📋 Executive Overview

**GobalShop.com** is a production-deployed, scalable full-stack web and mobile platform built to power modern digital asset marketplaces and software engineering agencies. Engineered from the ground up with the **MERN Stack (MongoDB, Express.js, React.js, Node.js)** and **Capacitor**, it delivers a unified experience across desktop browsers and native Android devices—complete with multi-currency checkout, automated PDF invoicing, real-time customer support, and an executive Admin Command Center.

---

## 🚀 Core Platform Capabilities

### 🛒 Multi-Currency Storefront & Instant Digital Delivery
- **Dynamic Currency Engine:** Seamless real-time switching between **USD (\$)** and **BDT (৳)** across product catalogs, carts, and checkout flows.
- **Payment Gateway Integration:** Production-ready checkout architecture integrated with **SSLCommerz** (Cards, Mobile Banking) and extensible for **Stripe / PayPal**.
- **Automated PDF Invoicing:** Instant generation of downloadable, itemized tax/purchase receipts upon order confirmation.

### 🛡️ Enterprise Security & Authentication
- **Dual-Mode Google OAuth 2.0:** Seamless one-click sign-in engineered to work natively on both **Web Browsers** and **Capacitor Android WebView** (`@capgo/capacitor-social-login`).
- **6-Digit Email OTP Verification:** Automated email verification workflow for secure account onboarding and password recovery.
- **Single-Device JWT Session Lock:** Backend session validation prevents unauthorized concurrent logins while ensuring uninterrupted checkout flows.
- **Strict CORS & Role-Based Firewall:** Whitelisted origin protection and dedicated `AdminRoute` guards protecting sensitive executive endpoints.

### 📊 Executive Admin Command Center (`/admin`)
- **Real-Time Revenue Analytics:** Interactive financial dashboards tracking total sales, order volume, and conversion trends.
- **Order & Fulfillment Management:** End-to-end order lifecycle tracking with one-click **CSV Financial Report Exports**.
- **KYC Verification & Live Support:** Built-in customer identity verification workflow and real-time helpline chat management.

### 📱 Cross-Platform Mobile App Architecture (`com.gobalshop.app`)
- **Native Android Wrapper:** Powered by **Capacitor**, syncing the responsive React frontend directly with native Android APIs and live cloud endpoints.
- **Native UX Polish:** Custom scroll-restoration management (`ScrollToTop`), native splash screen, custom app icon, and Play Store `.aab` readiness.

### 🔍 Technical SEO & Legal Governance
- **Search Engine Ready:** Verified on **Google Search Console** with dynamic meta tags (`react-helmet-async`), JSON-LD structured data, `sitemap.xml`, and `robots.txt`.
- **Built-In Compliance:** Dedicated modules for **Terms of Service**, **Privacy Policy**, **Refund & SLA Matrix**, and **AML Policy**.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React.js, Vite, Tailwind CSS, React Router DOM, Axios, React Helmet Async |
| **Backend** | Node.js, Express.js, RESTful API Architecture, JWT, Bcryptjs |
| **Database** | MongoDB Atlas, Mongoose ODM (with automated TTL index cleanup) |
| **Mobile App** | Capacitor 9, Android Studio, `@capgo/capacitor-social-login` |
| **Cloud & DevOps** | Vercel (Global Edge CDN), Render (24/7 Cloud Server), UptimeRobot Monitoring |

---

## 🏗️ System Architecture

```text
gobalshop/
├── client/                     # React + Vite Frontend & Capacitor Mobile Wrapper
│   ├── android/                # Native Android Studio Project (com.gobalshop.app)
│   ├── public/                 # SEO Assets (sitemap.xml, robots.txt, static icons)
│   └── src/
│       ├── components/         # Reusable UI, Navbar, Footer, LiveChat, ScrollToTop
│       ├── context/            # Global App, Auth & Currency State Management
│       ├── data/               # Structured Catalog & Fallback Asset Handlers
│       ├── pages/              # Storefront, Checkout, AdminDashboard, Legal, Auth
│       └── utils/              # Configured Axios Interceptors & SEO Helpers
├── server/                     # Node.js + Express REST API Backend
│   ├── config/                 # MongoDB Atlas Connection & Environment Setup
│   ├── controllers/            # Business Logic (Orders, Auth, Payments, KYC, Admin)
│   ├── middleware/             # JWT Verification, Session Lock & Admin Guards
│   ├── models/                 # Mongoose Schemas (User, Order, Product, Review, KYC)
│   └── routes/                 # Modular REST API Endpoints
├── AI_BLUEPRINT.md             # Technical Architecture Reference
├── CLIENT_OVERVIEW.md          # Executive Handover Summary
└── README.md                   # Project Documentation
```

---

## ⚡ Local Development Setup

### 1. Clone the Repository
```bash
git clone (https://github.com/FreelancerRahmatullah/gobalshop-platform.git)
cd gobalshop
```

### 2. Backend Setup (`server/`)
```bash
cd server
npm install
```
Create a `.env` file inside `server/` with your credentials:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
FRONTEND_URL=http://localhost:5173
GOOGLE_CLIENT_ID=your_google_oauth_client_id
STORE_ID=your_sslcommerz_store_id
STORE_PASSWD=your_sslcommerz_store_password
IS_LIVE=false
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup (`client/`)
```bash
cd ../client
npm install
npm run dev
```

### 4. Build & Sync Native Android App
```bash
cd client
npm run build
npx cap sync android
```
Open `client/android` in **Android Studio** and select **Build → Generate App Bundles or APKs → Generate APKs**.

---

## 👨‍💻 Author & Engineering Contact

**Rahmatullah** — *Full-Stack MERN Web & Cross-Platform Mobile App Developer*
- **Specialties:** Full-Stack Web Applications, SaaS Dashboards, Payment Gateways (Stripe / SSLCommerz / Paddle), React-to-Android App Conversion, Cloud Deployment.
- **Live Platform:** (https://gobalshop-platform.vercel.app/)

---

<div align="center">
  <sub>Engineered with clean architecture, security, and scalability in mind.</sub>
</div>
