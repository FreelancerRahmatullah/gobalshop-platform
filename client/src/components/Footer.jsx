import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Globe } from "lucide-react";
import { getWhatsAppUrl, getTelegramUrl } from "../utils/contactLinks";
import { WhatsAppIcon, TelegramIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 pb-24 mt-auto">
      {/* আন্তর্জাতিক SaaS সাইটের মতো সফট স্লেট-গ্রে ব্যাকগ্রাউন্ড ও ক্লিন বর্ডার */}
      <footer className="max-w-7xl mx-auto bg-slate-100/90 text-slate-600 rounded-3xl overflow-hidden border border-slate-200/90">
        
        {/* উপরের ৪ কলামের ফুটার গ্রিড */}
        <div className="px-6 sm:px-10 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* ১ম কলাম: ব্র্যান্ড পরিচিতি ও মিনিমাল সোশ্যাল আইকন */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center">
              <span className="text-2xl font-black tracking-tight">
                <span className="bg-gradient-to-r from-[#0f296d] via-[#1d4ed8] to-[#0284c7] bg-clip-text text-transparent">
                  GobalShop
                </span>
                <span className="text-primary">.com</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              The elite digital ecosystem for custom web engineering, mobile apps, and production-ready commercial source codes.
            </p>

            {/* আন্তর্জাতিক মানের ছোট, ক্লিন ও রাউন্ড সোশ্যাল আইকন */}
            <div className="flex items-center space-x-3 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp: +880 1774-060159"
                className="w-9 h-9 rounded-full bg-white hover:bg-[#25D366] text-[#25D366] hover:text-white border border-slate-200 hover:border-[#25D366] flex items-center justify-center shadow-2xs transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>

              <a
                href={getTelegramUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                title="Telegram: @rahmat597306"
                className="w-9 h-9 rounded-full bg-white hover:bg-[#229ED9] text-[#229ED9] hover:text-white border border-slate-200 hover:border-[#229ED9] flex items-center justify-center shadow-2xs transition-all"
              >
                <TelegramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* ২য় কলাম: আমাদের সার্ভিসসমূহ */}
          <div>
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-500 font-medium">
              <li>
                <Link to="/our-services/software" className="hover:text-primary transition-colors">
                  MERN Web & App Development
                </Link>
              </li>
              <li>
                <Link to="/our-services/consulting" className="hover:text-primary transition-colors">
                  24/7 Website Management & SEO
                </Link>
              </li>
              <li>
                <Link to="/our-services/api" className="hover:text-primary transition-colors">
                  Premium API & Payment Modules
                </Link>
              </li>
              <li>
                <Link to="/our-services/saas" className="hover:text-primary transition-colors">
                  SaaS Source Codes & UI/UX Kits
                </Link>
              </li>
            </ul>
          </div>

          {/* ৩য় কলাম: লিগ্যাল ও কমপ্লায়েন্স */}
          <div>
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4">
              Legal & Compliance
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-500 font-medium">
              <li>
                <Link to="/legal/terms" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/legal/privacy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/legal/refund" className="hover:text-primary transition-colors">
                  Refund & SLA Matrix
                </Link>
              </li>
              <li>
                <Link to="/legal/aml" className="hover:text-primary transition-colors">
                  AML / Crypto Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* ৪র্থ কলাম: পেমেন্ট গেটওয়ে */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">
              Accepted Payment Rails
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Multi-currency card payments, mobile banking, and global digital settlement rails supported.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <span className="bg-white border border-slate-200/90 text-[11px] py-1.5 px-3 rounded-lg text-slate-700 font-mono font-bold text-center">
                VISA / MC
              </span>
              <span className="bg-white border border-slate-200/90 text-[11px] py-1.5 px-3 rounded-lg text-slate-700 font-mono font-bold text-center">
                PayPal
              </span>
              <span className="bg-white border border-slate-200/90 text-[11px] py-1.5 px-3 rounded-lg text-slate-700 font-mono font-bold text-center">
                Payoneer
              </span>
              <span className="bg-white border border-slate-200/90 text-[11px] py-1.5 px-3 rounded-lg text-slate-700 font-mono font-bold text-center">
                SSLCommerz
              </span>
            </div>
          </div>

        </div>

        {/* নিচের কপিরাইট ও ট্রাস্ট বার */}
        <div className="border-t border-slate-200/90 py-5 px-6 sm:px-10 bg-slate-200/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} <strong className="text-slate-800">GobalShop.com</strong>. All international rights reserved.
          </p>
          <div className="flex items-center space-x-5 text-[11px] font-bold text-slate-600">
            <span className="flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 text-primary mr-1" /> 256-Bit SSL Secured
            </span>
            <span className="flex items-center">
              <Globe className="w-3.5 h-3.5 text-sky-600 mr-1" /> Global Delivery
            </span>
          </div>
        </div>

      </footer>
    </div>
  );
}
