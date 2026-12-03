import React, { useContext } from "react";
import {
  Code2,
  CheckCircle2,
  MessageSquare,
  ArrowRight,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { DEFAULT_SERVICE_ITEMS } from "../data/defaultServices";
import useSeo from "../utils/useSeo";

export default function Services() {
useSeo({
  title: 'Engineering & Development Services',
  description: 'Explore our full-stack web development, mobile app engineering, 24/7 website care, and technical SEO packages.',
  keywords: 'Web Development Packages, App Development Agency, Technical SEO Services',
  canonicalPath: '/services'
});

  const { products } = useContext(AppContext);
  const banners = JSON.parse(localStorage.getItem("siteBanners") || "{}");

  const dbServices = products.filter((p) => p.productType === "Service");
  const rawServices = dbServices.length > 0 ? dbServices : DEFAULT_SERVICE_ITEMS;

  // ফুটারের সিরিয়াল অনুযায়ী সাজানো হচ্ছে (1. MERN -> 2. App -> 3. Management -> 4. SEO)
  const getOrderRank = (title) => {
    const t = title.toLowerCase();
    if (t.includes('mern') || t.includes('website development')) return 1;
    if (t.includes('app')) return 2;
    if (t.includes('management') || t.includes('maintenance')) return 3;
    if (t.includes('seo') || t.includes('domain')) return 4;
    return 5;
  };

  const displayServices = [...rawServices].sort((a, b) => getOrderRank(a.title) - getOrderRank(b.title));


  const getPackageSlug = (title) => {
    const t = title.toLowerCase();
    if (t.includes("app")) return "app-dev";
    if (t.includes("management") || t.includes("maintenance"))
      return "web-management";
    if (t.includes("seo") || t.includes("domain")) return "seo-server";
    return "mern-web";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* ১. উপরের হিরো ব্যানার (আলাদা ব্যাকগ্রাউন্ড সহ) */}
      <div
        className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden shadow-md"
        style={
          banners.servicesHero
            ? {
                backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.78), rgba(15, 23, 42, 0.78)), url(${banners.servicesHero})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            Enterprise Digital Solutions
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            End-to-End Web & App{" "}
            <span className="text-primary">Engineering Services</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From building full-stack MERN applications and mobile apps to
            managing your live servers and SEO—we handle everything to scale
            your online business globally.
          </p>
        </div>
      </div>

      {/* ২. নিচের সার্ভিস কার্ড বক্স (৩য় ছবির মতো আলাদা ব্যাকগ্রাউন্ড সহ) */}
      <div
        className="rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs bg-slate-100/70"
        style={
          banners.servicesGrid
            ? {
                backgroundImage: `linear-gradient(rgba(248, 250, 252, 0.85), rgba(248, 250, 252, 0.85)), url(${banners.servicesGrid})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {displayServices.map((service, idx) => (
            <div
              key={service._id || idx}
              className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Code2 className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white">
                    {service.brand || "Pro Service"}
                  </span>
                </div>

                <Link
                  to={`/services/${getPackageSlug(service.title)}`}
                  className="block group/title"
                >
                  <h2 className="text-2xl font-black text-slate-900 mb-2 group-hover/title:text-primary transition-colors cursor-pointer">
                    {service.title}
                  </h2>
                </Link>

                <div className="text-sm font-extrabold text-[#f85606] mb-4">
                  Starting at ${Number(service.price).toFixed(2)}
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="space-y-2.5 border-t border-slate-100 pt-5 mb-8">
                  <div className="flex items-center space-x-2.5 text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>100% Custom Architecture & Source Code</span>
                  </div>
                  <div className="flex items-center space-x-2.5 text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>International Payment & API Ready</span>
                  </div>
                  <div className="flex items-center space-x-2.5 text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>24/7 Priority Technical Support</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://wa.me! I am interested in your ${encodeURIComponent(service.title)} service.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-primary hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-5 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Discuss on WhatsApp</span>
                </a>
                <Link
                  to={`/services/${getPackageSlug(service.title)}`}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider py-3.5 px-5 rounded-xl flex items-center justify-center space-x-2 transition-all"
                >
                  <span>Explore Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-center text-white">
        <div className="max-w-2xl mx-auto space-y-5">
          <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
            Need a Custom Website, Bug Fix, or Server Migration?
          </h3>
          <p className="text-slate-400 text-sm sm:text-base">
            Tell us your exact project requirements. Get a free technical
            consultation within 30 minutes.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white font-bold text-sm py-3.5 px-7 rounded-xl inline-flex items-center space-x-2"
            >
              <MessageSquare className="w-5 h-5" />{" "}
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0088cc] text-white font-bold text-sm py-3.5 px-7 rounded-xl inline-flex items-center space-x-2"
            >
              <Globe className="w-5 h-5" /> <span>Message on Telegram</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
