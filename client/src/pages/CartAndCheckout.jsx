import React, { useContext, useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import CheckoutSummaryBox from "../components/checkout/CheckoutSummaryBox";

const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD ($) - US Dollar", rate: 1 },
  { code: "EUR", symbol: "€", label: "EUR (€) - Euro", rate: 0.92 },
  { code: "GBP", symbol: "£", label: "GBP (£) - British Pound", rate: 0.79 },
  {
    code: "CAD",
    symbol: "C$",
    label: "CAD (C$) - Canadian Dollar",
    rate: 1.38,
  },
  {
    code: "AUD",
    symbol: "A$",
    label: "AUD (A$) - Australian Dollar",
    rate: 1.52,
  },
  { code: "BDT", symbol: "৳", label: "BDT (৳) - Bangladeshi Taka", rate: 120 },
];

export default function CartAndCheckout() {
  const { cartItems, removeFromCart, clearCart, user, showToast } =
    useContext(AppContext);
  const [paymentMethod, setPaymentMethod] = useState("SSLCommerz");
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [deliveryNote, setDeliveryNote] = useState("");
  const [loading, setLoading] = useState(false);

  const [promoInput, setPromoInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const navigate = useNavigate();

  const subtotalUSD = cartItems.reduce(
    (acc, item) => acc + item.price * (item.qty || 1),
    0,
  );
  const discountAmountUSD = appliedCoupon
    ? (subtotalUSD * appliedCoupon.discountPercent) / 100
    : 0;
  const finalTotalUSD = Math.max(0, subtotalUSD - discountAmountUSD);

  const activeCurrency =
    CURRENCIES.find((c) => c.code === selectedCurrency) || CURRENCIES[0];
  const convertedFinalTotal = (finalTotalUSD * activeCurrency.rate).toFixed(2);

  const handleApplyCoupon = async () => {
    if (!promoInput.trim()) return;
    try {
      const { data } = await API.post("/coupons/validate", {
        code: promoInput.trim(),
      });
      setAppliedCoupon({
        code: data.code,
        discountPercent: data.discountPercent,
      });
      showToast(
        `Promo code "${data.code}" applied (${data.discountPercent}% OFF)!`,
        "success",
      );
    } catch (error) {
      setAppliedCoupon(null);
      showToast(
        error.response?.data?.message || "Invalid or expired promo code.",
        "error",
      );
    }
  };

  const handleCheckout = async () => {
    if (!user) {
      showToast("Please login first to complete your order.", "error");
      return navigate("/login");
    }
    if (cartItems.length === 0) {
      return showToast("Your shopping cart is empty.", "error");
    }

    setLoading(true);
    const formattedItems = cartItems.map((i) => ({
      product: i._id,
      title: i.title,
      qty: i.qty || 1,
      price: i.price,
      image: i.image,
    }));

    try {
      if (paymentMethod === "SSLCommerz") {
        const itemNames = cartItems
          .map((i) => `${i.title} (x${i.qty || 1})`)
          .join(", ");
        const { data } = await API.post("/payments/sslcommerz-init", {
          orderItems: formattedItems,
          packageName: `${cartItems.reduce((a, b) => a + (b.qty || 1), 0)} Item(s)`,
          serviceTitle: itemNames,
          amount: Number(finalTotalUSD.toFixed(2)),
          selectedCurrency,
          couponCode: appliedCoupon?.code || "",
          discountAmount: Number(discountAmountUSD.toFixed(2)),
          shippingAddress: deliveryNote.trim() || "Digital Delivery",
        });

        if (data.url) {
          window.location.replace(data.url);
        }
      } else if (paymentMethod === "COD") {
        await API.post("/payments/create-order", {
          orderItems: formattedItems,
          totalPrice: Number(finalTotalUSD.toFixed(2)),
          paymentMethod: `Cash on Delivery (${selectedCurrency})`,
          couponCode: appliedCoupon?.code || "",
          discountAmount: Number(discountAmountUSD.toFixed(2)),
          shippingAddress: deliveryNote.trim() || "Digital Delivery",
        });

        clearCart();
        showToast(
          "Order placed successfully! Redirecting to your order tracker...",
          "success",
        );
        navigate("/orders");
      }
    } catch (error) {
      showToast(
        error.response?.data?.message || "Checkout failed. Please try again.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  if (user?.isAdmin || user?.isOwner) {
    return <Navigate to="/admin" replace />;
  }
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 w-full">
      <h2 className="text-2xl font-black text-slate-900 mb-6">
        Global Cart & Multi-Currency Checkout
      </h2>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white border border-slate-100 rounded-2xl text-slate-400">
          Your shopping cart is empty.
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between shadow-2xs"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image || "/logo.png"}
                    className="w-16 h-16 object-cover rounded-xl border"
                    alt={item.title}
                  />
                  <div>
                    <h4 className="font-bold text-sm text-slate-800">
                      {item.title}
                    </h4>
                    <span className="text-xs font-semibold text-emerald-600 block mt-1">
                      ${Number(item.price).toFixed(2)} USD x {item.qty || 1}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item._id)}
                  className="text-slate-400 hover:text-red-500 p-2 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <CheckoutSummaryBox
            currencies={CURRENCIES}
            selectedCurrency={selectedCurrency}
            setSelectedCurrency={setSelectedCurrency}
            promoInput={promoInput}
            setPromoInput={setPromoInput}
            handleApplyCoupon={handleApplyCoupon}
            appliedCoupon={appliedCoupon}
            subtotalUSD={subtotalUSD}
            discountAmountUSD={discountAmountUSD}
            activeCurrency={activeCurrency}
            convertedFinalTotal={convertedFinalTotal}
            deliveryNote={deliveryNote}
            setDeliveryNote={setDeliveryNote}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            loading={loading}
            handleCheckout={handleCheckout}
          />
        </div>
      )}
    </div>
  );
}
