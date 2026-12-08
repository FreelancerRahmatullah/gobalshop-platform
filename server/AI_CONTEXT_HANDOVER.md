# Project & Career Master Handover Context (GobalShop & Freelancing)

## 1. Developer Identity & Current Status
- **Developer:** Rahmatullah (Full-Stack MERN Web & Cross-Platform Android App Developer)
- **Location:** Bangladesh
- **Current Stage:** Full-stack web platform, Android mobile app (.apk), and Fiverr/LinkedIn/Upwork profiles are 100% live and complete. Ready for client acquisition, order handling, custom domain migration, and scaling.

## 2. Live Project Architecture (`GobalShop.com`)
- **Frontend:** React.js + Tailwind CSS + Vite (`client/`), hosted live on **Vercel** (`https://vercel.app`). Verified on **Google Search Console** via meta tag in `client/index.html`.
- **Backend:** Node.js + Express (`server/`), hosted live on **Render** (`https://onrender.com`) with strict CORS firewall (`allowedOrigins` includes Vercel URL + `http://localhost`, `https://localhost`, `capacitor://localhost`).
- **Database:** MongoDB Atlas (Users, Orders, Products, Reviews, KYC, Messages with TTL auto-cleanup).
- **Key Features Built:**
  - Multi-currency checkout (USD/BDT) with SSLCommerz & automated PDF invoice generation.
  - Executive Admin Command Center (`/admin`) with live revenue analytics, order management, CSV export, and KYC verification.
  - Authentication: Email/Password, 6-digit Email OTP verification, Single-Device JWT Session Lock, and Google OAuth 2.0.
  - Auto-logout response interceptor in `client/src/utils/api.js` on `401` token expiration.
  - Safe fallback product image handling in `client/src/data/digitalData.js` and `DigitalProducts.jsx`.

## 3. Native Android App (`com.gobalshop.app`)
- **Framework:** Capacitor 9 (`client/capacitor.config.json` & `client/android/`).
- **Native Plugins:** `@capgo/capacitor-social-login` configured in `client/src/pages/Login.jsx` using `Capacitor.isNativePlatform()` for native Android Google Sign-In (Android OAuth Client ID + debug SHA-1 configured in Google Cloud Console, OAuth Consent Screen published).
- **Rebuild Workflow:**
  1. `cd client && npm run build && npx cap sync android`
  2. Open `client/android` in Android Studio -> **Build -> Generate App Bundles or APKs -> Generate APKs** (`client/android/app/build/outputs/apk/debug/app-debug.apk`).

## 4. Marketplace Profiles Completed
- **Fiverr (`@smart_for_you`):** 4 Active Gigs live (1. React Website to Android App APK/AAB, 2. Full-Stack MERN E-Commerce/SaaS Web App, 3. Stripe/SSLCommerz/Google Login Integration, 4. React/Node Bug Fixing & Vercel/Render Deployment). Aware of phishing attachments (`4.35 kB` scam bots) and strict no-external-contact rules.
- **LinkedIn:** All-Star profile with Headline, Summary, Featured project link, Providing Services enabled, and first showcase post published.
- **Upwork:** Profile completed (`$20/hr`), Portfolio project published with live URL and screenshots, winning proposal templates ready.

## 5. Next Pending Milestones (Pick Up From Here)
1. **Payoneer & Withdrawal Setup:** Connect Payoneer / local bank account to Fiverr and Upwork for receiving international payments in Bangladesh.
2. **Custom Domain Migration (When Purchased):** Connect custom domain (`gobalshop.com`) to Vercel (`A: 76.76.21.21`, `CNAME: https://vercel-dns.com`), update `FRONTEND_URL` in Render, `allowedOrigins` in `server/server.js`, Google Cloud Console Authorized Origins, and `sitemap.xml` / `robots.txt` for SEO.
3. **First Client Order & Delivery:** Guide through real order requirements, milestone delivery, Play Store `.aab` release signing (if requested by client), and 5-star review management.
