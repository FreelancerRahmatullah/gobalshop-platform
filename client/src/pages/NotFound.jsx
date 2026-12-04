import React from "react";
import { Link } from "react-router-dom";
import { Home, Compass, AlertCircle } from "lucide-react";
import useSeo from "../utils/useSeo";

export default function NotFound() {
  // 404 পেজের SEO টাইটেল সেট করা হচ্ছে
  useSeo({
    title: "404 — Page Not Found",
    description: "The page you are looking for does not exist on GobalShop.com.",
  });

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 text-center shadow-xs space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-500 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-primary bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Error 404
          </span>
          <h1 className="text-3xl font-black text-slate-900 pt-2">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            The link you followed may be broken, or the page may have been moved. Explore our engineering services or ready-to-use source codes below.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="w-full sm:w-auto bg-primary hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider px-6 py-3.5 rounded-xl inline-flex items-center justify-center space-x-2 transition-colors shadow-2xs"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/digital-products"
            className="w-full sm:w-auto bg-slate-100 hover:bg-slate-900 text-slate-800 hover:text-white text-xs font-black uppercase tracking-wider px-6 py-3.5 rounded-xl inline-flex items-center justify-center space-x-2 transition-colors"
          >
            <Compass className="w-4 h-4" />
            <span>Browse Products</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
