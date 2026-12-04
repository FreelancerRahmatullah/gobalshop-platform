import React from 'react';
import { Globe, Tag, FileText, CreditCard, Banknote, ShieldCheck, X } from 'lucide-react';
import { SUPPORTED_CURRENCIES } from '../../utils/checkoutHelper';

export default function CheckoutSummaryBox({
  currencies = SUPPORTED_CURRENCIES,
  selectedCurrency = 'USD',
  setSelectedCurrency,
  couponInput = '',
  setCouponInput,
  appliedCoupon = null,
  applyingCoupon = false,
  onApplyCoupon,
  onRemoveCoupon,
  deliveryNote = '',
  setDeliveryNote,
  subtotalUSD = 0,
  discountAmountUSD = 0,
  finalTotalUSD = 0,
  currencyObj,
  convertedTotal,
  paymentMethod = 'SSLCommerz',
  setPaymentMethod,
  placingOrder = false,
  onPlaceOrder,
}) {
  const safeCurrencies = Array.isArray(currencies) && currencies.length > 0 ? currencies : SUPPORTED_CURRENCIES;
  const activeCurrency = currencyObj || safeCurrencies.find((c) => c.code === selectedCurrency) || safeCurrencies[0];
  const displayTotal = convertedTotal ?? (Number(finalTotalUSD) * activeCurrency.rate).toFixed(2);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
      <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-3.5">
        Order Summary
      </h2>

      {/* কারেন্সি সিলেক্টর */}
      <div>
        <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 flex items-center mb-1.5">
          <Globe className="w-3.5 h-3.5 text-primary mr-1" /> Preferred Currency
        </label>
        <select
          value={selectedCurrency}
          onChange={(e) => setSelectedCurrency?.(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-hidden focus:border-primary"
        >
          {safeCurrencies.map((c) => (
            <option key={c.code} value={c.code}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {/* প্রোমো কুপন কোড */}
      <div>
        <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 flex items-center mb-1.5">
          <Tag className="w-3.5 h-3.5 text-primary mr-1" /> Promo Code
        </label>
        {appliedCoupon ? (
          <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-xs">
            <span className="font-black text-emerald-800">
              🎉 {appliedCoupon.code} ({appliedCoupon.discountPercent}% OFF)
            </span>
            <button type="button" onClick={onRemoveCoupon} className="text-red-500 hover:text-red-700 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="E.G. WELCOME10"
              value={couponInput}
              onChange={(e) => setCouponInput?.(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-bold uppercase focus:outline-hidden focus:border-primary"
            />
            <button
              type="button"
              disabled={applyingCoupon}
              onClick={onApplyCoupon}
              className="bg-slate-900 hover:bg-primary text-white text-xs font-black px-4 py-2 rounded-xl cursor-pointer transition-colors shrink-0"
            >
              {applyingCoupon ? '...' : 'Apply'}
            </button>
          </div>
        )}
      </div>

      {/* ডেলিভারি নোট */}
      <div>
        <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 flex items-center mb-1.5">
          <FileText className="w-3.5 h-3.5 text-primary mr-1" /> Delivery Note (Optional)
        </label>
        <input
          type="text"
          placeholder="GitHub username or delivery email note..."
          value={deliveryNote}
          onChange={(e) => setDeliveryNote?.(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-hidden focus:border-primary"
        />
      </div>

      {/* টাকার হিসাব */}
      <div className="border-t border-slate-100 pt-4 space-y-2 text-xs">
        <div className="flex justify-between text-slate-500 font-semibold">
          <span>Subtotal (USD):</span>
          <span>${Number(subtotalUSD).toFixed(2)}</span>
        </div>

        {Number(discountAmountUSD) > 0 && (
          <div className="flex justify-between text-emerald-600 font-bold">
            <span>Promo Discount:</span>
            <span>-${Number(discountAmountUSD).toFixed(2)}</span>
          </div>
        )}

        <div className="flex items-baseline justify-between pt-2 border-t border-slate-100">
          <span className="text-sm font-black text-slate-900">Total Payable:</span>
          <span className="text-xl font-black text-primary">
            {activeCurrency.symbol}{displayTotal} {activeCurrency.code}
          </span>
        </div>
      </div>

      {/* পেমেন্ট মেথড নির্বাচন */}
      <div className="space-y-2">
        <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
          Payment Method
        </label>

        <button
          type="button"
          onClick={() => setPaymentMethod?.('SSLCommerz')}
          className={`w-full p-3 rounded-xl border text-left text-xs font-bold flex items-center space-x-2.5 cursor-pointer transition-all ${
            paymentMethod === 'SSLCommerz'
              ? 'border-primary bg-emerald-50/50 text-slate-900'
              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <CreditCard className="w-4 h-4 text-primary shrink-0" />
          <span>Online Payment (Card / Mobile Banking)</span>
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod?.('COD')}
          className={`w-full p-3 rounded-xl border text-left text-xs font-bold flex items-center space-x-2.5 cursor-pointer transition-all ${
            paymentMethod === 'COD'
              ? 'border-primary bg-emerald-50/50 text-slate-900'
              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Banknote className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Cash on Delivery / Manual Invoice</span>
        </button>
      </div>

      {/* অর্ডার কনফার্ম বাটন */}
      <button
        type="button"
        disabled={placingOrder}
        onClick={onPlaceOrder}
        className="w-full bg-primary hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider py-4 rounded-xl shadow-sm cursor-pointer transition-colors disabled:opacity-50"
      >
        {placingOrder ? 'Processing Order...' : 'Pay Now & Place Order'}
      </button>

      <div className="flex items-center justify-center space-x-1.5 text-[10px] font-bold text-slate-400">
        <ShieldCheck className="w-3.5 h-3.5 text-primary" />
        <span>256-Bit SSL Encrypted Digital Checkout</span>
      </div>
    </div>
  );
}
