import React from "react";
import { Terminal } from "lucide-react";
import { WhatsAppIcon } from "../SocialIcons";

export default function HeroTechCard({ card, techItems, bgImage }) {
  return (
    <div
      className="lg:col-span-5 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm relative overflow-hidden"
      style={
        bgImage
          ? {
              backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.90), rgba(248, 250, 252, 0.94)), url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : {}
      }
    >
      {/* উপরের হেডার ও লাইভ স্ট্যাটাস */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center space-x-2">
          <Terminal className="w-5 h-5 text-primary" />
          <span className="text-xs font-black uppercase tracking-wider text-slate-900">
            Core Tech Stack
          </span>
        </div>
        <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full">
          ● {card.statusText}
        </span>
      </div>

      {/* টেকনোলজি ব্যাজ লিস্ট */}
      <div className="flex flex-wrap gap-1.5">
        {techItems.map((tech, index) => (
          <span
            key={index}
            className="bg-slate-50 border border-slate-200/80 text-slate-700 text-[11px] font-bold px-2.5 py-1 rounded-lg"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* ৭টি স্ট্যাটাস মেট্রিক্স বক্স */}
      <div className="space-y-2.5 pt-1">
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="bg-slate-50/90 p-3 rounded-2xl border border-slate-200/70">
            <div className="text-lg sm:text-xl font-black text-slate-900">{card.stat1Val}</div>
            <div className="text-[9px] font-bold text-slate-500 uppercase mt-0.5">{card.stat1Label}</div>
          </div>
          <div className="bg-slate-50/90 p-3 rounded-2xl border border-slate-200/70">
            <div className="text-lg sm:text-xl font-black text-primary">{card.stat2Val}</div>
            <div className="text-[9px] font-bold text-slate-500 uppercase mt-0.5">{card.stat2Label}</div>
          </div>
          <div className="bg-slate-50/90 p-3 rounded-2xl border border-slate-200/70">
            <div className="text-lg sm:text-xl font-black text-amber-500">{card.stat3Val}</div>
            <div className="text-[9px] font-bold text-slate-500 uppercase mt-0.5">{card.stat3Label}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="bg-slate-50/90 p-2.5 rounded-2xl border border-slate-200/70">
            <div className="text-sm sm:text-base font-black text-sky-600">{card.stat4Val}</div>
            <div className="text-[9px] font-bold text-slate-500 uppercase mt-0.5">{card.stat4Label}</div>
          </div>
          <div className="bg-slate-50/90 p-2.5 rounded-2xl border border-slate-200/70">
            <div className="text-sm sm:text-base font-black text-slate-900">{card.stat5Val}</div>
            <div className="text-[9px] font-bold text-slate-500 uppercase mt-0.5">{card.stat5Label}</div>
          </div>
          <div className="bg-slate-50/90 p-2.5 rounded-2xl border border-slate-200/70">
            <div className="text-sm sm:text-base font-black text-emerald-600">{card.stat6Val}</div>
            <div className="text-[9px] font-bold text-slate-500 uppercase mt-0.5">{card.stat6Label}</div>
          </div>
        </div>

        <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-xl px-4 py-2.5 flex items-center justify-between text-xs font-bold">
          <span className="text-slate-600 uppercase text-[10px] tracking-wider">{card.stat7Label}</span>
          <span className="text-emerald-700 font-black">{card.stat7Val}</span>
        </div>
      </div>

      {/* ফ্রি কনসালটেশন WhatsApp বাটন */}
      <a
        href={card.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-slate-900 hover:bg-primary text-white text-xs font-black uppercase tracking-wider py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-2xs"
      >
        <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
        <span>{card.btnText}</span>
      </a>
    </div>
  );
}
