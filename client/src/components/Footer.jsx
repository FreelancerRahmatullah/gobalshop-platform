import React from "react";
import { MessageSquare, Send } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 pb-8 mt-auto">
      <footer className="max-w-7xl mx-auto bg-slate-900 text-slate-300 rounded-2xl shadow-sm overflow-hidden border border-slate-800">
        {/* Upper Footer Links */}
        <div className="px-6 sm:px-10 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="text-xl font-bold text-white tracking-tight">
              GobalShop<span className="text-primary">.com</span>
            </span>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              The elite digital ecosystem for premium web services, curated
              corporate digital products, and decentralized payment
              accessibility.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  to="/our-services/software"
                  className="hover:text-white transition"
                >
                  MERN Web & App Development
                </Link>
              </li>
              <li>
                <Link
                  to="/our-services/consulting"
                  className="hover:text-white transition"
                >
                  24/7 Website Management & SEO
                </Link>
              </li>
              <li>
                <Link
                  to="/our-services/api"
                  className="hover:text-white transition"
                >
                  Premium API & Payment Modules
                </Link>
              </li>
              <li>
                <Link
                  to="/our-services/saas"
                  className="hover:text-white transition"
                >
                  SaaS Source Codes & UI/UX Kits
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Legal & Compliance
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/legal/terms" className="hover:text-white transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/privacy"
                  className="hover:text-white transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/refund"
                  className="hover:text-white transition"
                >
                  Refund & SLA Matrix
                </Link>
              </li>
              <li>
                <Link to="/legal/aml" className="hover:text-white transition">
                  AML / Crypto Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Accepted Payment Rails
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Card Payments, PayPal, Payoneer, and multi-network
              Cryptocurrencies supported globally.
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="bg-slate-800 border border-slate-700 text-[10px] px-2.5 py-1 rounded text-slate-200 font-mono">
                VISA/MC
              </span>
              <span className="bg-slate-800 border border-slate-700 text-[10px] px-2.5 py-1 rounded text-slate-200 font-mono">
                PayPal
              </span>
              <span className="bg-slate-800 border border-slate-700 text-[10px] px-2.5 py-1 rounded text-slate-200 font-mono">
                Payoneer
              </span>
              <span className="bg-slate-800 border border-slate-700 text-[10px] px-2.5 py-1 rounded text-slate-200 font-mono">
                BTC/USDT
              </span>
            </div>
          </div>
        </div>

        {/* Copyright Notice */}
        <div className="border-t border-slate-800 py-5 px-6 text-center text-xs text-slate-500 bg-slate-950/40">
          &copy; {new Date().getFullYear()} GobalShop.com. All international
          rights reserved. Owned and operated via verified servers.
        </div>
      </footer>

      {/* Floating WhatsApp & Telegram Buttons */}
      <div className="fixed bottom-6 inset-x-0 z-50 pointer-events-none px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-end">
          <div className="flex flex-col space-y-3 pointer-events-auto">
            <a 
              href="https://wa.me01774060159" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-[#25D366] text-white p-3.5 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-6 h-6 fill-white stroke-none" />
            </a>

            <a 
              href="https://t.me" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-[#0088cc] text-white p-3.5 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
              title="Chat on Telegram"
            >
              <Send className="w-5 h-5 fill-white stroke-none translate-x-[-1px]" />
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}
