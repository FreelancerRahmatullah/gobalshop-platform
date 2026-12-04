import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Code2 } from "lucide-react";
import { AppContext } from "../context/AppContext";
import * as defaultServicesModule from "../data/defaultServices";
import { getWhatsAppUrl, getTelegramUrl } from "../utils/contactLinks";
import useSeo from "../utils/useSeo";

const defaultServices =
  Object.values(defaultServicesModule).find((val) => Array.isArray(val)) || [];

export default function Services() {
  
  useSeo({
    title: "End-to-End Web & App Engineering Services",
    description:
      "Custom MERN stack web development, iOS & Android mobile apps, 24/7 website management, and technical SEO by GobalShop.com.",
    canonicalPath: "/services",
  });

  const { products } = useContext(AppContext);
  const banners = JSON.parse(localStorage.getItem("siteBanners") || "{}");

  const dbServices = Array.isArray(products)
    ? products.filter((p) => p.category === "Service" || p.isService)
    : [];
  const serviceList = dbServices.length > 0 ? dbServices : defaultServices;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-10">
      {/* উপরের হিরো ব্যানার */}
      <div
        className="bg-gradient-to-br from-slate-50 via-white to-emerald-50/70 rounded-3xl p-8 sm:p-14 text-center border border-slate-200/90 shadow-xs space-y-4 relative overflow-hidden"
        style={
          banners.servicesBanner
            ? {
                backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.90), rgba(248, 250, 252, 0.94)), url(${banners.servicesBanner})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        <span className="inline-block bg-emerald-50 text-primary border border-emerald-200 text-[10px] font-black uppercase tracking-widest px-3.5 py-1 rounded-full">
          Enterprise Digital Solutions
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight max-w-3xl mx-auto leading-tight">
          End-to-End Web & App{" "}
          <span className="text-primary">Engineering Services</span>
        </h1>
        <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          From building full-stack MERN applications and mobile apps to managing
          your live servers and SEO—we handle everything to scale your online
          business globally.
        </p>
      </div>

      {/* সার্ভিস কার্ড গ্রিড */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {serviceList.map((srv, idx) => {
          const detailPath = srv.slug
            ? `/services/${srv.slug}`
            : `/services/${srv._id}`;

          const serviceWhatsAppLink = getWhatsAppUrl(
            `Hello GobalShop.com! I would like to discuss your "${srv.title}" service.`
          );

          const highlights =
            Array.isArray(srv.highlights) && srv.highlights.length > 0
              ? srv.highlights
              : [
                  "100% Custom Architecture & Source Code",
                  "International Payment & API Ready",
                  "24/7 Priority Technical Support",
                ];

          return (
            <div
              key={srv._id || srv.slug || idx}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-primary flex items-center justify-center">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <span className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                    {srv.badge || "Most Popular"}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-black text-slate-900">
                    {srv.title}
                  </h3>
                  <p className="text-xs font-black text-amber-600 mt-1">
                    Starting at ${Number(srv.startingPrice || srv.price || 299).toFixed(2)}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {srv.shortDesc || srv.description}
                </p>

                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {highlights.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-center text-xs font-semibold text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={serviceWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#1ebe5d] text-white text-[11px] font-black uppercase tracking-wider py-3 px-4 rounded-xl inline-flex items-center justify-center space-x-2 transition-colors shadow-2xs"
                >
                  <svg viewBox="0 0 32 32" fill="currentColor" className="w-4 h-4 shrink-0">
                    <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.58-1.726a12.74 12.74 0 0 0 6.324 1.676h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2z" />
                  </svg>
                  <span>Discuss on WhatsApp</span>
                </a>

                <Link
                  to={detailPath}
                  className="bg-slate-100 hover:bg-slate-900 text-slate-800 hover:text-white text-[11px] font-black uppercase tracking-wider py-3 px-4 rounded-xl inline-flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <span>Explore Packages</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* নিচের কাস্টম প্রজেক্ট ও সরাসরি কন্টাক্ট ব্যানার */}
      <div className="bg-slate-100/90 border border-slate-200/90 rounded-3xl p-8 sm:p-12 text-center space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 max-w-2xl mx-auto">
          Need a Custom Website, Bug Fix, or Server Migration?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
          Tell us your exact project requirements. Get a free technical
          consultation within 30 minutes directly from our lead engineer.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <a
            href={getWhatsAppUrl(
              "Hello GobalShop.com! I need a custom website, bug fix, or server migration consultation."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-black px-6 py-3.5 rounded-xl inline-flex items-center space-x-2 shadow-sm transition-transform hover:scale-[1.02]"
          >
            <svg viewBox="0 0 32 32" fill="currentColor" className="w-4 h-4">
              <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.58-1.726a12.74 12.74 0 0 0 6.324 1.676h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2z" />
            </svg>
            <span>Chat on WhatsApp</span>
          </a>

          <a
            href={getTelegramUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#229ED9] hover:bg-[#1b8cc2] text-white text-xs font-black px-6 py-3.5 rounded-xl inline-flex items-center space-x-2 shadow-sm transition-transform hover:scale-[1.02]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
            <span>Message on Telegram</span>
          </a>
        </div>
      </div>
    </div>
  );
}
