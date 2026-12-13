import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import ClientTestimonialsSection from "./components/home/ClientTestimonialsSection";
import FaqSection from "./components/FaqSection";
import ProductDetails from "./pages/ProductDetails";
import CartAndCheckout from "./pages/CartAndCheckout";
import OrderTracking from "./pages/OrderTracking";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import Footer from "./components/Footer";
import AdminRoute from "./components/AdminRoute";
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import DigitalProducts from "./pages/DigitalProducts";
import DigitalProductDetails from "./pages/DigitalProductDetails";
import LegalPage from "./pages/LegalPage";
import ServiceOverviewPage from "./pages/ServiceOverviewPage";
import UserProfile from "./pages/UserProfile";
import AboutUs from "./pages/AboutUs";
import LiveHelplineChat from "./components/LiveHelplineChat";
import ForgotPassword from "./pages/ForgotPassword";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
          <Navbar />

          <main className="grow">
            <Routes>
              {/* হোমপেজ: হিরো, প্রোডাক্ট/সার্ভিস গ্রিড, ক্লায়েন্ট রিভিউ ও FAQ */}
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <ProductGrid />
                    <ClientTestimonialsSection />
                    <FaqSection />
                  </>
                }
              />

              {/* পাবলিক ও সার্ভিস রাউটসমূহ */}
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:id" element={<ServiceDetails />} />
              <Route path="/digital-products" element={<DigitalProducts />} />
              <Route
                path="/digital-products/:id"
                element={<DigitalProductDetails />}
              />
              <Route path="/legal/:type" element={<LegalPage />} />
              <Route
                path="/our-services/:slug"
                element={<ServiceOverviewPage />}
              />
              <Route path="/about" element={<AboutUs />} />

              {/* কাস্টমার ও অথেনটিকেশন রাউটসমূহ */}
              <Route path="/cart" element={<CartAndCheckout />} />
              <Route path="/orders" element={<OrderTracking />} />
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* সুরক্ষিত অ্যাডমিন ও ওনার ড্যাশবোর্ড */}
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />

              {/* ৪0৪ পেজ (সবার শেষে থাকতে হবে) */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <LiveHelplineChat />
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
