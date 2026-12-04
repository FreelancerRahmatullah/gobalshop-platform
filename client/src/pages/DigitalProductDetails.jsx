import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ShoppingCart,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Star,
  ExternalLink,
} from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import ProductReviews from "../components/ProductReviews";
import useSeo from "../utils/useSeo";

export default function DigitalProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, user, showToast } = useContext(AppContext);

  const [product, setProduct] = useState(() =>
    Array.isArray(products) ? products.find((p) => p._id === id) || null : null
  );
  const [loading, setLoading] = useState(!product);

  useSeo({
    title: product?.title
      ? `${product.title} — Commercial Source Code`
      : "Commercial Source Code & Digital Asset Details",
    description:
      product?.description ||
      "Production-ready commercial source code and digital engineering assets on GobalShop.com.",
    canonicalPath: `/digital-products/${id}`,
  });

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        if (data) setProduct(data);
      } catch (error) {
        console.error("Failed to fetch digital product:", error);
      } finally {
        setLoading(false);
      }
    };

    if (Array.isArray(products) && products.length > 0) {
      const found = products.find((p) => p._id === id);
      if (found) {
        setProduct(found);
        setLoading(false);
        return;
      }
    }
    fetchSingleProduct();
  }, [id, products]);

  const handleAddToCart = () => {
    if (!product) return;
    if (user?.isAdmin || user?.isOwner) {
      return showToast?.("Staff accounts cannot place orders.", "error");
    }
    addToCart(product);
  };

  const handleBuyNow = () => {
    if (!product) return;
    if (user?.isAdmin || user?.isOwner) {
      return showToast?.("Staff accounts cannot place orders.", "error");
    }
    addToCart(product);
    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-sm font-bold text-slate-400">
        Loading digital asset details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-black text-slate-800">Digital Product Not Found</h2>
        <Link to="/digital-products" className="inline-flex items-center space-x-2 btn-primary px-6 py-2.5 text-xs">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Digital Products</span>
        </Link>
      </div>
    );
  }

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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-10">
      <Link
        to="/digital-products"
        className="inline-flex items-center space-x-2 text-xs font-bold text-slate-600 hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Digital Products</span>
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-50 aspect-video">
            <img src={product.image || "/logo.png"} alt={product.title} className="w-full h-full object-cover" />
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

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">{product.title}</h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{product.description}</p>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-baseline justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 block">One-Time Commercial License</span>
              <div className="flex items-baseline space-x-2.5 mt-0.5">
                <span className="text-3xl font-black text-slate-900">${Number(product.price || 0).toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-sm font-bold text-slate-400 line-through">${Number(product.originalPrice).toFixed(2)}</span>
                )}
              </div>
            </div>
            <span className="text-[11px] font-black text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-lg">Instant Delivery</span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800">Included in Package:</h3>
            <ul className="space-y-2">
              {features.map((feat, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs text-slate-600 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={handleBuyNow}
              className="bg-primary hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider py-3.5 px-5 rounded-xl flex items-center justify-center space-x-2 cursor-pointer shadow-sm transition-colors"
            >
              <Zap className="w-4 h-4" />
              <span>Buy Now & Checkout</span>
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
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

      <ProductReviews product={product} />
    </div>
  );
}
