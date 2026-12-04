import React, { useState, useContext } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import CartItemsPanel from "../components/checkout/CartItemsPanel";
import CheckoutSummaryBox from "../components/checkout/CheckoutSummaryBox";
import { calculateCheckoutTotals } from "../utils/checkoutHelper";
import useSeo from "../utils/useSeo";

export default function CartAndCheckout() {
  useSeo({
    title: "Global Cart & Multi-Currency Checkout",
    description: "Complete your commercial software or engineering order securely on GobalShop.com.",
    canonicalPath: "/cart",
  });

  const { user, cartItems, updateQty, removeFromCart, clearCart, showToast } = useContext(AppContext);
  const navigate = useNavigate();

  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [paymentMethod, setPaymentMethod] = useState("SSLCommerz");
  const [deliveryNote, setDeliveryNote] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [applyingCoupon, setApplyingCoupon] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  // Admin বা Owner হলে কার্ট পেজে না রেখে Admin Panel-এ পাঠিয়ে দেবে
  if (user?.isAdmin || user?.isOwner) return <Navigate to="/admin" replace />;

  const totals = calculateCheckoutTotals(
    cartItems,
    appliedCoupon?.discountPercent || 0,
    selectedCurrency
  );

  // প্রোমো কুপন যাচাই ও প্রয়োগ
  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return showToast?.("Please enter a promo code.", "error");

    setApplyingCoupon(true);
    try {
      const { data } = await API.post("/coupons/validate", {
        code,
        orderAmount: totals.subtotalUSD,
      });
      setAppliedCoupon(data);
      showToast?.(`Promo code "${data.code}" applied (${data.discountPercent}% OFF)!`, "success");
    } catch (error) {
      setAppliedCoupon(null);
      showToast?.(error.response?.data?.message || "Invalid or expired promo code.", "error");
    } finally {
      setApplyingCoupon(false);
    }
  };

  // অর্ডার সাবমিট ও পেমেন্ট প্রসেসিং
  const handlePlaceOrder = async () => {
    if (!user) {
      showToast?.("Please login first to complete checkout.", "error");
      return navigate("/login");
    }

    setPlacingOrder(true);
    const formattedItems = cartItems.map((item) => ({
      title: item.title,
      qty: item.qty || 1,
      price: Number(item.price || 0),
      image: item.image || "/logo.png",
      product: item._id,
    }));

    try {
      if (paymentMethod === "SSLCommerz") {
        const { data } = await API.post("/payments/sslcommerz-init", {
          amount: totals.finalTotalUSD,
          selectedCurrency,
          orderItems: formattedItems,
          couponCode: appliedCoupon?.code || "",
          discountAmount: totals.discountAmountUSD,
          shippingAddress: deliveryNote.trim() || "Digital Delivery",
        });
        if (data?.url) window.location.replace(data.url);
      } else {
        await API.post("/payments/create-order", {
          orderItems: formattedItems,
          paymentMethod: `Cash on Delivery / Manual (${selectedCurrency})`,
          totalPrice: totals.finalTotalUSD,
          couponCode: appliedCoupon?.code || "",
          discountAmount: totals.discountAmountUSD,
          shippingAddress: deliveryNote.trim() || "Digital Delivery",
        });
        clearCart?.();
        showToast?.("Order placed successfully! Track progress in My Orders.", "success");
        navigate("/orders");
      }
    } catch (error) {
      showToast?.(error.response?.data?.message || "Checkout failed. Please try again.", "error");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-900">Your Cart is Empty</h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          Explore our commercial source codes, SaaS starter kits, and custom engineering services.
        </p>
        <Link to="/digital-products" className="inline-flex items-center space-x-2 btn-primary px-6 py-3 text-xs">
          <span>Browse Digital Products</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
        Global Cart & Multi-Currency Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <CartItemsPanel
            cartItems={cartItems}
            updateQty={updateQty}
            removeFromCart={removeFromCart}
          />
        </div>

        <div className="lg:col-span-5">
          <CheckoutSummaryBox
            selectedCurrency={selectedCurrency}
            setSelectedCurrency={setSelectedCurrency}
            couponInput={couponInput}
            setCouponInput={setCouponInput}
            appliedCoupon={appliedCoupon}
            applyingCoupon={applyingCoupon}
            onApplyCoupon={handleApplyCoupon}
            onRemoveCoupon={() => { setAppliedCoupon(null); setCouponInput(""); }}
            deliveryNote={deliveryNote}
            setDeliveryNote={setDeliveryNote}
            subtotalUSD={totals.subtotalUSD}
            discountAmountUSD={totals.discountAmountUSD}
            finalTotalUSD={totals.finalTotalUSD}
            currencyObj={totals.currencyObj}
            convertedTotal={totals.convertedTotal}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            placingOrder={placingOrder}
            onPlaceOrder={handlePlaceOrder}
          />
        </div>
      </div>
    </div>
  );
}
