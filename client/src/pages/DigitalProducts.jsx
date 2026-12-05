import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Star,
  Download,
  ShieldCheck,
  Zap,
  Sparkles,
} from "lucide-react";
import { AppContext } from "../context/AppContext";
import * as digitalDataModule from "../data/digitalData";
import useSeo from "../utils/useSeo";

const defaultDigitalProducts =
  Object.values(digitalDataModule).find((val) => Array.isArray(val)) || [];

const CATEGORIES = ["All", "Source Code", "UI/UX Kits", "AI & Tools", "Plugins & APIs"];

// সার্ভিস আইটেমগুলোকে ডিজিটাল প্রোডাক্ট পেজ থেকে বাদ দেওয়ার ফাংশন (যাতে ভাঙা ছবির কার্ড না আসে)
const SERVICE_KEYWORDS = [
  "web development",
  "website management",
  "app development",
  "seo & server",
  "service",
];

export default function DigitalProducts() {
  useSeo({
    title: "Ready-to-Use Source Codes, UI Kits & Digital Assets",
    description:
      "Instant download MERN e-commerce source codes, SaaS Figma UI kits, AI tools, and commercial plugins on GobalShop.com.",
    canonicalPath: "/digital-products",
  });

  const { products, addToCart, user, showToast } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();
  const banners = JSON.parse(localStorage.getItem("siteBanners") || "{}");

  // ডাটাবেস থেকে শুধুমাত্র আসল ডিজিটাল প্রোডাক্টগুলো নেওয়া হচ্ছে (সার্ভিস বাদ দিয়ে)
  const dbDigital = Array.isArray(products)
    ? products.filter((p) => {
        if (p.isService) return false;
        const cat = (p.category || "").toLowerCase();
        return !SERVICE_KEYWORDS.some((kw) => cat.includes(kw));
      })
    : [];

  const allProducts = dbDigital.length > 0 ? dbDigital : defaultDigitalProducts;

  const filteredProducts = allProducts.filter((item) => {
    if (selectedCategory === "All") return true;
    return (item.category || "").toLowerCase() === selectedCategory.toLowerCase();
  });

  const handleBuyNow = (item) => {
    if (user?.isAdmin || user?.isOwner) {
      return showToast?.("Staff accounts cannot place orders.", "error");
    }
    addToCart(item);
    navigate("/cart");
  };

  const handleAdd = (item) => {
    if (user?.isAdmin || user?.isOwner) {
      return showToast?.("Staff accounts cannot place orders.", "error");
    }
    addToCart(item);
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-8">
      {/* উপরের ব্যানার: আগের ডিজাইন ঠিক রেখে শুধু ব্যাকগ্রাউন্ড হালকা Light Enterprise করা হয়েছে */}
      <div
        className="bg-gradient-to-br from-slate-50 via-white to-emerald-50/80 rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xs space-y-4 relative overflow-hidden"
        style={
          banners.digitalBanner
            ? {
                backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.90), rgba(248, 250, 252, 0.94)), url(${banners.digitalBanner})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        <span className="inline-flex items-center space-x-1.5 bg-emerald-50 text-primary border border-emerald-200 text-[11px] font-black px-3.5 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Instant Digital Download Store</span>
        </span>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight max-w-3xl leading-tight">
          Ready-to-Use <span className="text-primary">Source Codes, UI Kits</span> & Digital Assets
        </h1>

        <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-bold text-slate-600">
          <span className="inline-flex items-center space-x-1.5">
            <Download className="w-4 h-4 text-primary" />
            <span>Instant Download</span>
          </span>
          <span className="inline-flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-sky-600" />
            <span>Commercial License</span>
          </span>
          <span className="inline-flex items-center space-x-1.5">
            <Zap className="w-4 h-4 text-amber-500" />
            <span>Lifetime Updates</span>
          </span>
        </div>
      </div>

      {/* ক্যাটাগরি ফিল্টার ও ৬টি ডিজিটাল প্রোডাক্ট কার্ড */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                selectedCategory === cat
                  ? "bg-primary text-white shadow-2xs"
                  : "bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((item, idx) => {
            const detailUrl = `/digital-products/${item._id || item.id || idx}`;
            const discountPct =
              item.originalPrice && item.price < item.originalPrice
                ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
                : null;

            return (
              <div
                key={item._id || item.id || idx}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <Link to={detailUrl} className="block relative aspect-video bg-slate-100 overflow-hidden">
                    <img
                      src={item.image || "/logo.png"}
                      alt={item.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/logo.png";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {item.badge && (
                      <span className="absolute top-3 left-3 bg-slate-900/90 text-white text-[9px] font-black uppercase px-2.5 py-1 rounded-md">
                        {item.badge}
                      </span>
                    )}
                    {item.techTag && (
                      <span className="absolute bottom-2.5 right-2.5 bg-white/95 text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-2xs">
                        {item.techTag}
                      </span>
                    )}
                  </Link>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-black uppercase">
                      <span className="text-primary">{item.category || "Source Code"}</span>
                      <span className="text-amber-500 inline-flex items-center">
                        <Star className="w-3 h-3 fill-current mr-0.5" />
                        {Number(item.rating || 5).toFixed(1)}
                      </span>
                    </div>

                    <Link to={detailUrl}>
                      <h3 className="text-sm sm:text-base font-black text-slate-900 hover:text-primary transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                    </Link>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-slate-100">
                  <div>
                    {item.originalPrice && (
                      <div className="flex items-center space-x-1.5 text-[11px]">
                        <span className="text-slate-400 line-through font-semibold">
                          ${Number(item.originalPrice).toFixed(2)}
                        </span>
                        {discountPct && (
                          <span className="text-red-500 font-black">-{discountPct}%</span>
                        )}
                      </div>
                    )}
                    <span className="text-xl font-black text-slate-900">
                      ${Number(item.price || 0).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer transition-colors"
                      title="Add to Cart"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleBuyNow(item)}
                      className="bg-primary hover:bg-emerald-600 text-white text-xs font-black px-4 py-2.5 rounded-xl cursor-pointer transition-colors shadow-2xs"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
