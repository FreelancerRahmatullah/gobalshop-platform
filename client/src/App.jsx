import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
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
import FaqSection from "./components/FaqSection";

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
          <Navbar />

          <main className="grow">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <ProductGrid />
                  </>
                }
              />
              {/* ডাইনামিক আইডি ভিত্তিক প্রোডাক্ট ডিটেইলস রাউট */}
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<CartAndCheckout />} />
              <Route path="/orders" element={<OrderTracking />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:id" element={<ServiceDetails />} />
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
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="*" element={<NotFound />} />
              <Route path="/" element={<FaqSection />} />
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />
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
