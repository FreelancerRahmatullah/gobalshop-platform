import React from "react";
import { ShieldCheck, CreditCard, Truck, Loader2, Globe, Tag, FileText } from "lucide-react";

export default function CheckoutSummaryBox({
  currencies,
  selectedCurrency,
  setSelectedCurrency,
  promoInput,
  setPromoInput,
  handleApplyCoupon,
  appliedCoupon,
  subtotalUSD,
  discountAmountUSD,
  activeCurrency,
  convertedFinalTotal,
  deliveryNote,
  setDeliveryNote,
  paymentMethod,
  setPaymentMethod,
  loading,
  handleCheckout,
}) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-5">
      <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wider">
        Order Summary
      </h3>

      {/* কারেন্সি সিলেক্ট */}
      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-1.5">
        <label className="text-[10px] font-black text-slate-500 uppercase flex items-center">
          <Globe className="w-3.5 h-3.5 text-primary mr-1" /> Preferred Currency
        </label>
        <select
          value={selectedCurrency}
          onChange={(e) => setSelectedCurrency(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold text-slate-900 cursor-pointer focus:outline-hidden focus:border-primary"
        >
          {currencies.map((curr) => (
            <option key={curr.code} value={curr.code}>
              {curr.label}
            </option>
          ))}
        </select>
      </div>

      {/* কুপন কোড */}
      <div className="space-y-2 border-b border-slate-100 pb-4">
        <label className="text-[10px] font-black text-slate-500 uppercase flex items-center">
          <Tag className="w-3.5 h-3.5 text-primary mr-1" /> Promo Code
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. WELCOME10"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono font-bold uppercase focus:outline-hidden focus:border-primary"
            value={promoInput}
            onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
          />
          <button
            type="button"
            onClick={handleApplyCoupon}
            className="bg-slate-900 hover:bg-primary text-white text-xs font-bold px-4 rounded-xl cursor-pointer shrink-0 transition-colors"
          >
            Apply
          </button>
        </div>
        {appliedCoupon && (
          <p className="text-[11px] font-bold text-emerald-600">
            ✅ {appliedCoupon.code} ({appliedCoupon.discountPercent}% OFF Applied)
          </p>
        )}
      </div>

      {/* ডেলিভারি নোট (ঐচ্ছিক) */}
      <div className="space-y-1.5 border-b border-slate-100 pb-4">
        <label className="text-[10px] font-black text-slate-500 uppercase flex items-center">
          <FileText className="w-3.5 h-3.5 text-primary mr-1" /> Delivery Note (Optional)
        </label>
        <input
          type="text"
          placeholder="GitHub username or delivery email note..."
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-hidden focus:border-primary"
          value={deliveryNote}
          onChange={(e) => setDeliveryNote(e.target.value)}
        />
      </div>

      {/* টাকার হিসাব */}
      <div className="space-y-2 text-xs">
        <div className="flex justify-between text-slate-500 font-semibold">
          <span>Subtotal (USD):</span>
          <span>${subtotalUSD.toFixed(2)}</span>
        </div>
        {appliedCoupon && (
          <div className="flex justify-between text-emerald-600 font-bold">
            <span>Discount ({appliedCoupon.discountPercent}%):</span>
            <span>-${discountAmountUSD.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between items-center pt-2 border-t border-slate-100">
          <span className="font-black text-slate-900 text-sm">Total Payable:</span>
          <span className="text-lg font-black text-primary">
            {activeCurrency.symbol}{convertedFinalTotal} {activeCurrency.code}
          </span>
        </div>
      </div>

      {/* পেমেন্ট মেথড */}
      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-500 uppercase block">
          Payment Method
        </label>
        <button
          type="button"
          onClick={() => setPaymentMethod("SSLCommerz")}
          className={`w-full p-3 rounded-xl border text-left text-xs font-bold flex items-center space-x-2.5 cursor-pointer transition-all ${
            paymentMethod === "SSLCommerz"
              ? "border-primary bg-emerald-50/70 text-emerald-950"
              : "border-slate-200 text-slate-600"
          }`}
        >
          <CreditCard className="w-4 h-4 text-primary shrink-0" />
          <span>Online Payment (Card / Mobile Banking)</span>
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod("COD")}
          className={`w-full p-3 rounded-xl border text-left text-xs font-bold flex items-center space-x-2.5 cursor-pointer transition-all ${
            paymentMethod === "COD"
              ? "border-primary bg-emerald-50/70 text-emerald-950"
              : "border-slate-200 text-slate-600"
          }`}
        >
          <Truck className="w-4 h-4 text-primary shrink-0" />
          <span>Cash on Delivery / Manual Invoice</span>
        </button>
      </div>

      {/* পেমেন্ট বাটন */}
      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className="w-full btn-primary py-3.5 text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <span>Pay Now & Place Order</span>
        )}
      </button>

      <div className="flex items-center justify-center space-x-1.5 text-[10px] text-slate-400 font-bold">
        <ShieldCheck className="w-3.5 h-3.5 text-primary" />
        <span>256-Bit SSL Encrypted Digital Checkout</span>
      </div>
    </div>
  );
}
