import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { getWhatsAppUrl } from "../utils/contactLinks";
import { WhatsAppIcon } from "./SocialIcons";

// আন্তর্জাতিক ক্লায়েন্টদের সবচেয়ে গুরুত্বপূর্ণ ৬টি প্রশ্নোত্তর
const FAQ_ITEMS = [
  {
    q: "1. Do I get 100% full source code ownership after purchase?",
    a: "Yes. Every custom software project and commercial digital product comes with 100% clean, well-documented, unencrypted source code with full commercial rights for personal or client projects.",
  },
  {
    q: "2. How fast will I receive my Digital Product or Custom Project?",
    a: "Commercial source codes and UI/UX kits are delivered immediately after payment verification. Custom MERN web and mobile apps follow clear milestone timelines (typically 5–21 days).",
  },
  {
    q: "3. Which international currencies and payment methods are supported?",
    a: "We support multi-currency checkout in USD ($), EUR (€), GBP (£), CAD (C$), AUD (A$), and BDT (৳) via SSLCommerz (International Cards & Mobile Banking) as well as Cash on Delivery for eligible orders.",
  },
  {
    q: "4. Can you customize a ready-made source code or build a new app from scratch?",
    a: "Absolutely! Our full-stack engineering team can customize any product on GobalShop.com or build a brand-new web/mobile platform tailored to your exact business workflow.",
  },
  {
    q: "5. Do you provide free bug fixes and technical support after delivery?",
    a: "Yes. Every order includes complimentary post-delivery technical support, deployment guidance, and bug fixes via our Live Helpline, WhatsApp, or Telegram.",
  },
  {
    q: "6. How does order cancellation and milestone protection work?",
    a: "You can cancel any order with one click from your 'My Orders' dashboard while its status is 'Pending'. Active custom projects are protected by milestone-based delivery approvals.",
  },
];

export default function FaqSection() {
  // প্রথম প্রশ্নটি ডিফল্টভাবে খোলা থাকবে
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      {/* সেকশন হেডার */}
      <div className="text-center space-y-2">
        <span className="inline-flex items-center space-x-1.5 bg-emerald-50 text-primary border border-emerald-200 text-[10px] font-black uppercase tracking-widest px-3.5 py-1 rounded-full">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Pre-Sale & Support FAQ</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
          Frequently Asked Questions
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          Clear answers about commercial licensing, instant delivery, global payments, and post-launch engineering care.
        </p>
      </div>

      {/* অ্যাকর্ডিয়ন প্রশ্নোত্তর তালিকা */}
      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                isOpen
                  ? "border-emerald-300 shadow-sm"
                  : "border-slate-200/80 shadow-2xs hover:border-slate-300"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="text-xs sm:text-sm font-black text-slate-900">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-primary" : "text-slate-400"
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* নিচে সরাসরি প্রশ্ন করার মিনিমাল বার */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <span className="font-bold text-slate-700">
          Still have a specific technical question before ordering?
        </span>
        <a
          href={getWhatsAppUrl("Hello GobalShop.com! I have a quick question before placing an order.")}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black px-4 py-2 rounded-xl inline-flex items-center space-x-1.5 transition-colors shrink-0"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>Ask on WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
