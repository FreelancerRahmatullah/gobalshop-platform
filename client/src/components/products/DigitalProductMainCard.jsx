import React from "react";
import {
  ShoppingCart,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Star,
  ExternalLink,
} from "lucide-react";

export default function DigitalProductMainCard({ product, onBuyNow, onAddToCart }) {
  const features =
    Array.isArray(product.features) && product.features.length > 0
      ? product.features
      : [
          "100% Clean, Modular & Well-Commented Source Code",
          "Commercial License for Unlimited Client Projects",
          "Complete Documentation & Environment Setup Guide",
          "Free Lifetime Bug Fixes & Priority Technical Support",
        ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* বাম পাশে: প্রোডাক্ট ইমেজ ও লাইভ প্রিভিউ */}
      <div className="lg:col-span-6 space-y-4">
        <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-50 aspect-video">
          <img
            src={product.image || "/logo.png"}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        {product.demoUrl && (
          <a
            href={product.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-primary" />
            <span>View Live Interactive Demo</span>
          </a>
        )}
      </div>

      {/* ডান পাশে: টাইটেল, দাম, ফিচার ও অর্ডার বাটন */}
      <div className="lg:col-span-6 space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black uppercase px-3 py-1 rounded-full">
            {product.category || "Commercial Source Code"}
          </span>
          <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-black px-2.5 py-1 rounded-full inline-flex items-center space-x-1">
            <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
            <span>{Number(product.rating || 5).toFixed(1)} Verified Rating</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
          {product.title}
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {product.description}
        </p>

        {/* মূল্য প্রদর্শন */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-baseline justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase text-slate-400 block">
              One-Time Commercial License
            </span>
            <div className="flex items-baseline space-x-2.5 mt-0.5">
              <span className="text-3xl font-black text-slate-900">
                ${Number(product.price || 0).toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm font-bold text-slate-400 line-through">
                  ${Number(product.originalPrice).toFixed(2)}
                </span>
              )}
            </div>
          </div>
          <span className="text-[11px] font-black text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-lg">
            Instant Delivery
          </span>
        </div>

        {/* প্যাকেজ ফিচার তালিকা */}
        <div className="space-y-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-800">
            Included in Package:
          </h3>
          <ul className="space-y-2">
            {features.map((feat, idx) => (
              <li
                key={idx}
                className="flex items-start space-x-2 text-xs text-slate-600 font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* অ্যাকশন বাটন */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onBuyNow}
            className="bg-primary hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider py-3.5 px-5 rounded-xl flex items-center justify-center space-x-2 cursor-pointer shadow-sm transition-colors"
          >
            <Zap className="w-4 h-4" />
            <span>Buy Now & Checkout</span>
          </button>

          <button
            type="button"
            onClick={onAddToCart}
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-black uppercase tracking-wider py-3.5 px-5 rounded-xl flex items-center justify-center space-x-2 cursor-pointer transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
        </div>

        <div className="flex items-center space-x-2 text-[11px] text-slate-500 pt-1">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
          <span>256-Bit SSL Encrypted Checkout • Verified Commercial Code</span>
        </div>
      </div>
    </div>
  );
}
