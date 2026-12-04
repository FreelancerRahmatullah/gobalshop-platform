import React, { useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  ShieldCheck,
  CheckCircle2,
  ShoppingCart,
  CreditCard,
  Star,
  FileCode,
  Zap,
} from "lucide-react";
import { AppContext } from "../context/AppContext";
import { DEFAULT_DIGITAL_ITEMS } from "../data/digitalData";
import ProductReviews from "../components/ProductReviews";
import useSeo from "../utils/useSeo";

const FALLBACK_IMG = "https://pexels.com";

export default function DigitalProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useContext(AppContext);

  // ডাটাবেস অথবা ডিফল্ট লিস্ট থেকে প্রোডাক্টটি খুঁজে বের করা হচ্ছে
  const item =
    products.find((p) => p._id === id) ||
    DEFAULT_DIGITAL_ITEMS.find((p) => p._id === id);
    
  useSeo({
    title: "Commercial Source Code & Digital Asset Details",
    description:
      "Explore features, live demo, verified buyer reviews, and instant download options on GobalShop.com.",
    canonicalPath: window.location.pathname,
  });

  if (!item) {
    return (
      <div className="text-center py-24 space-y-4">
        <h2 className="text-2xl font-black text-slate-800">
          Digital Asset Not Found
        </h2>
        <Link
          to="/digital-products"
          className="text-primary font-bold underline"
        >
          Back to Digital Products
        </Link>
      </div>
    );
  }

  const handleBuyNow = () => {
    addToCart(item);
    navigate("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back Button */}
      <Link
        to="/digital-products"
        className="inline-flex items-center text-sm font-bold text-slate-600 hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Digital Store
      </Link>

      {/* Main Details Container */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* বাম পাশে: প্রিভিউ ইমেজ এবং হাইলাইটস (7 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-video bg-slate-100 rounded-2xl overflow-hidden border border-slate-200">
            <img
              src={item.image || FALLBACK_IMG}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = FALLBACK_IMG;
              }}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 bg-slate-900/90 text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider">
              {item.brand || "Verified Asset"}
            </span>
          </div>

          {/* বিস্তারিত বিবরণ বক্স */}
          <div className="bg-slate-50/70 rounded-2xl p-6 border border-slate-100 space-y-4">
            <h3 className="text-lg font-black text-slate-900">
              Product Overview & Technical Specifications
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
              {item.description ||
                "Production-ready digital asset engineered for speed, scalability, and clean architecture. Includes full documentation and commercial usage rights."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-200/60">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>100% Clean & Well-Documented Files</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>Commercial & Client Project License</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>Instant Cloud / ZIP Download Access</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>Free Lifetime Updates & Bug Fixes</span>
              </div>
            </div>
          </div>
        </div>

        {/* ডান পাশে: প্রাইস, ফাইল ইনফো এবং চেকআউট কার্ড (5 Columns) */}
        <div className="lg:col-span-5 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/80 space-y-6 sticky top-24">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-primary bg-emerald-100/70 px-3 py-1 rounded-full">
                {item.category}
              </span>
              <span className="flex items-center text-xs font-bold text-slate-700">
                <Star className="w-4 h-4 text-amber-400 fill-current mr-1" />{" "}
                5.0 (Verified)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug pt-2">
              {item.title}
            </h1>
          </div>

          {/* Price Box */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-baseline justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase block">
                One-Time License Fee
              </span>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-4xl font-black text-slate-950">
                  ${Number(item.price).toFixed(2)}
                </span>
                {item.originalPrice > item.price && (
                  <span className="text-sm text-slate-400 line-through font-bold">
                    ${Number(item.originalPrice).toFixed(2)}
                  </span>
                )}
              </div>
            </div>
            {item.originalPrice > item.price && (
              <span className="bg-red-100 text-red-600 text-xs font-black px-2.5 py-1 rounded-lg">
                SAVE{" "}
                {Math.round(
                  ((item.originalPrice - item.price) / item.originalPrice) *
                    100,
                )}
                %
              </span>
            )}
          </div>

          {/* Technical Meta Info */}
          <div className="space-y-3 text-xs font-bold text-slate-600 bg-white p-5 rounded-2xl border border-slate-100">
            <div className="flex justify-between items-center pb-2.5 border-b border-slate-50">
              <span className="flex items-center text-slate-400">
                <FileCode className="w-4 h-4 mr-1.5 text-primary" /> File
                Format:
              </span>
              <span className="text-slate-900">
                {item.fileType || "ZIP / Cloud Archive"}
              </span>
            </div>
            <div className="flex justify-between items-center pb-2.5 border-b border-slate-50">
              <span className="flex items-center text-slate-400">
                <Download className="w-4 h-4 mr-1.5 text-primary" /> Delivery
                Method:
              </span>
              <span className="text-emerald-600">Instant Digital Download</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center text-slate-400">
                <Zap className="w-4 h-4 mr-1.5 text-amber-500" /> Support &
                Updates:
              </span>
              <span className="text-slate-900">Included (Lifetime)</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <button
              onClick={handleBuyNow}
              className="w-full btn-primary py-4 text-xs font-black uppercase tracking-wider shadow-md flex items-center justify-center space-x-2 cursor-pointer"
            >
              <CreditCard className="w-4 h-4" />
              <span>Buy Now & Instant Checkout</span>
            </button>

            <button
              onClick={() => addToCart(item)}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Shopping Cart</span>
            </button>
          </div>

          <div className="flex items-center justify-center space-x-1.5 text-[11px] text-slate-500 font-bold pt-1">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>256-Bit SSL Secured Payment via SSLCommerz</span>
          </div>
        </div>
      </div>
      <ProductReviews product={item} />
    </div>
  );
}
