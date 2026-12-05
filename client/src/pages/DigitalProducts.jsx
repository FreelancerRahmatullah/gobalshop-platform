import React, { useState, useContext } from "react";
import {
  Sparkles,
  Download,
  ShieldCheck,
  ShoppingCart,
  Star,
  Zap,
} from "lucide-react";
import { AppContext } from "../context/AppContext";
import { useNavigate, Link } from "react-router-dom";
import { DEFAULT_DIGITAL_ITEMS } from "../data/digitalData";
import useSeo from "../utils/useSeo";

const FALLBACK_IMG = "https://pexels.com";

export default function DigitalProducts() {
  useSeo({
  title: 'Commercial Source Codes & Digital Assets',
  description: 'Buy production-ready SaaS starter kits, e-commerce scripts, API modules, and UI/UX kits with instant download.',
  keywords: 'Buy Source Code, React SaaS Kit, Node.js Script, UI UX Kit',
  canonicalPath: '/digital-products'
});

  const { products, addToCart } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const banners = JSON.parse(localStorage.getItem("siteBanners") || "{}");

  const dbDigitalItems = products.filter((p) => p.productType === "Digital");
  const displayItems =
    dbDigitalItems.length > 0 ? dbDigitalItems : DEFAULT_DIGITAL_ITEMS;
  const categories = [
    "All",
    ...new Set(displayItems.map((item) => item.category)),
  ];

  const filteredAssets =
    selectedCategory === "All"
      ? displayItems
      : displayItems.filter((item) => item.category === selectedCategory);

  const handleBuyNow = (item) => {
    addToCart(item);
    navigate("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* ১. উপরের হিরো ব্যানার (আলাদা ব্যাকগ্রাউন্ড সহ) */}
      {/* শুধুমাত্র উপরের ব্যানারটির কালার পরিবর্তন করে International Light Enterprise করা হলো */}
      <div
        className="bg-gradient-to-br from-slate-50 via-white to-emerald-50/80 rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xs space-y-4 relative overflow-hidden"
        style={
          banners?.digitalBanner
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


      {/* ২. নিচের ডিজিটাল প্রোডাক্ট কন্টেইনার বক্স (৩য় ছবির মতো আলাদা ব্যাকগ্রাউন্ড সহ) */}
      <div
        className="rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs bg-slate-100/70 space-y-8"
        style={
          banners.digitalGrid
            ? {
                backgroundImage: `linear-gradient(rgba(248, 250, 252, 0.85), rgba(248, 250, 252, 0.85)), url(${banners.digitalGrid})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-primary text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAssets.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-video bg-slate-100 overflow-hidden">
                  <Link
                    to={`/digital-products/${item._id}`}
                    className="block relative aspect-video bg-slate-100 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={item.image || FALLBACK_IMG}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMG;
                      }}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                      {item.brand || "Digital"}
                    </span>
                    {item.fileType && (
                      <span className="absolute bottom-3 right-3 bg-white/95 text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                        {item.fileType}
                      </span>
                    )}
                  </Link>
                  <span className="absolute top-3 left-3 bg-slate-900/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                    {item.brand || "Digital"}
                  </span>
                  {item.fileType && (
                    <span className="absolute bottom-3 right-3 bg-white/95 text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                      {item.fileType}
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-primary uppercase">
                      {item.category}
                    </span>
                    <span className="flex items-center font-bold text-slate-600">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-current mr-1" />{" "}
                      5.0
                    </span>
                  </div>
                  <Link to={`/digital-products/${item._id}`}>
                    <h3 className="font-extrabold text-slate-900 text-base line-clamp-2 group-hover:text-primary transition-colors cursor-pointer">
                      {item.title}
                    </h3>
                  </Link>
                </div>
              </div>

            <div className="px-6 pb-6 pt-3 border-t border-slate-50 flex items-center justify-between">
              <div>
                {item.originalPrice > item.price && (
                  <div className="flex items-center space-x-1.5 mb-0.5">
                    <span className="text-xs text-slate-400 line-through">
                      ${Number(item.originalPrice).toFixed(2)}
                    </span>
                    <span className="bg-red-100 text-red-600 text-[10px] font-black px-1.5 py-0.5 rounded">
                      -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                    </span>
                  </div>
                )}
                <span className="text-2xl font-black text-slate-950">
                  ${Number(item.price).toFixed(2)}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => addToCart(item)} 
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer" 
                  title="Add to Cart"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleBuyNow(item)} 
                  className="bg-primary hover:bg-emerald-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-xs"
                >
                  Buy Now
                </button>
              </div>
            </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
