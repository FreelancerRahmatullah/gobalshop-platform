import React from "react";
import { ShieldCheck, CreditCard } from "lucide-react";
import { getWhatsAppUrl } from "../utils/contactLinks";
import { WhatsAppIcon } from "./SocialIcons";

const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD ($) - US Dollar", rate: 1 },
  { code: "EUR", symbol: "€", label: "EUR (€) - Euro", rate: 0.92 },
  { code: "GBP", symbol: "£", label: "GBP (£) - British Pound", rate: 0.79 },
  { code: "CAD", symbol: "C$", label: "CAD (C$) - Canadian Dollar", rate: 1.38 },
  { code: "AUD", symbol: "A$", label: "AUD (A$) - Australian Dollar", rate: 1.52 },
  { code: "BDT", symbol: "৳", label: "BDT (৳) - Bangladeshi Taka", rate: 120 },
];

export default function ServiceCheckoutBox({
  service,
  activePkg,
  selectedCurrency,
  setSelectedCurrency,
  projectNote,
  setProjectNote,
  loading,
  onOrder,
}) {
  const activeCurrency =
    CURRENCIES.find((c) => c.code === selectedCurrency) || CURRENCIES[0];
  const convertedPrice = (Number(activePkg.price) * activeCurrency.rate).toFixed(2);

  return (
    <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-5">
      <h3 className="text-base font-black text-slate-900 border-b border-slate-100 pb-3">
        Order Summary & Checkout
      </h3>

      <div>
        <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1.5">
          Select Payment Currency
        </label>
        <select
          value={selectedCurrency}
          onChange={(e) => setSelectedCurrency(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-900 focus:outline-hidden focus:border-primary"
        >
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-[11px] font-bold uppercase text-slate-500 block mb-1.5">
          Project Requirements / Note (Optional)
        </label>
        <textarea
          rows="2"
          placeholder="Briefly describe your domain, features, or reference link..."
          value={projectNote}
          onChange={(e) => setProjectNote(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-hidden focus:border-primary"
        />
      </div>

      <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-4 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase text-emerald-800 block">
            Total Payable ({activeCurrency.code})
          </span>
          <span className="text-2xl font-black text-slate-900">
            {activeCurrency.symbol}
            {convertedPrice}
          </span>
        </div>
        <span className="text-[11px] font-bold text-slate-500">
          (${Number(activePkg.price).toFixed(2)} USD)
        </span>
      </div>

      <button
        type="button"
        disabled={loading}
        onClick={onOrder}
        className="w-full bg-primary hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider py-4 px-5 rounded-xl flex items-center justify-center space-x-2 cursor-pointer shadow-sm transition-colors disabled:opacity-50"
      >
        <CreditCard className="w-4 h-4" />
        <span>{loading ? "Connecting Gateway..." : "Order & Pay via SSLCommerz"}</span>
      </button>

      <a
        href={getWhatsAppUrl(
          `Hello GobalShop.com! I want to discuss "${service.title}" (${activePkg.name} - $${activePkg.price}) before ordering.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-[#25D366]/15 hover:bg-[#25D366] text-[#15803d] hover:text-white border border-[#25D366]/30 text-xs font-black py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-colors"
      >
        <WhatsAppIcon className="w-4 h-4" />
        <span>Ask Questions on WhatsApp</span>
      </a>

      <div className="flex items-center justify-center space-x-1.5 text-[11px] text-slate-500 pt-1">
        <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
        <span>Milestone Protection & 100% Source Code Ownership</span>
      </div>
    </div>
  );
}
