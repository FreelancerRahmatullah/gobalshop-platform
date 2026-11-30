import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  ShieldCheck,
  Sparkles,
  MessageSquare,
  Terminal,
} from "lucide-react";

export default function Hero() {
  const banners = JSON.parse(localStorage.getItem("siteBanners") || "{}");
  const savedCard = JSON.parse(localStorage.getItem("heroTechCard") || "{}");

  const card = {
    statusText: savedCard.statusText || "Available for Projects",
    techList:
      savedCard.techList ||
      "React.js, Next.js, Node.js, Express, MongoDB, React Native, Flutter, Tailwind CSS, AWS / VPS, SSLCommerz & Stripe",
    stat1Val: savedCard.stat1Val || "120+",
    stat1Label: savedCard.stat1Label || "Projects Built",
    stat2Val: savedCard.stat2Val || "99.9%",
    stat2Label: savedCard.stat2Label || "Uptime SLA",
    stat3Val: savedCard.stat3Val || "5.0★",
    stat3Label: savedCard.stat3Label || "Client Rating",
    stat4Val: savedCard.stat4Val || "15K+",
    stat4Label: savedCard.stat4Label || "Global Users",
    stat5Val: savedCard.stat5Val || "< 15m",
    stat5Label: savedCard.stat5Label || "Response Time",
    stat6Val: savedCard.stat6Val || "99%",
    stat6Label: savedCard.stat6Label || "Satisfied Users",
    stat7Val: savedCard.stat7Val || "8 Live",
    stat7Label: savedCard.stat7Label || "Active Projects",
    btnText: savedCard.btnText || "Book Free 15-Min Consultation",
    whatsappLink:
      savedCard.whatsappLink ||
      "https://wa.me! I want a free technical consultation for my project.",
  };
  const techItems = card.techList
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
      <div
        className="bg-slate-900 rounded-3xl p-8 sm:p-14 lg:p-16 text-white relative overflow-hidden shadow-xl border border-slate-800"
        style={
          banners.homeHero
            ? {
                backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.84), rgba(15, 23, 42, 0.88)), url(${banners.homeHero})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* বাম পাশে: মূল ভ্যালু প্রপোজিশন */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Global Full-Stack Engineering & Digital Asset Studio</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black tracking-tight leading-[1.12]">
              We Build Scalable{" "}
              <span className="text-primary">Web Apps, Mobile Apps</span> & SaaS
              Platforms
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              From custom MERN stack development and iOS/Android apps to 24/7
              server management and ready-to-launch source codes—everything your
              business needs to scale globally.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/services"
                className="bg-primary hover:bg-emerald-600 text-white font-bold text-sm px-7 py-4 rounded-xl inline-flex items-center space-x-2 shadow-lg transition-transform hover:scale-[1.02]"
              >
                <span>Explore Engineering Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/digital-products"
                className="bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm px-7 py-4 rounded-xl inline-flex items-center space-x-2 transition-colors"
              >
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span>Ready-to-Use Source Codes</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs font-bold text-slate-300">
              <span className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" />{" "}
                100% Source Ownership
              </span>
              <span className="flex items-center">
                <ShieldCheck className="w-4 h-4 text-primary mr-2 shrink-0" />{" "}
                Milestone Protection
              </span>
              <span className="flex items-center">
                <MessageSquare className="w-4 h-4 text-emerald-400 mr-2 shrink-0" />{" "}
                24/7 Priority Support
              </span>
            </div>
          </div>

          {/* ডান পাশে: অ্যাডমিন থেকে কন্ট্রোলযোগ্য Core Tech Stack কার্ড (আলাদা ব্যাকগ্রাউন্ড সহ) */}
          <div
            className="lg:col-span-5 bg-slate-800/70 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden"
            style={
              banners.homeTechCard
                ? {
                    backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.80), rgba(15, 23, 42, 0.85)), url(${banners.homeTechCard})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : {}
            }
          >
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
              <div className="flex items-center space-x-2">
                <Terminal className="w-5 h-5 text-primary" />
                <span className="text-xs font-black uppercase tracking-wider text-slate-200">
                  Core Tech Stack
                </span>
              </div>
              <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full">
                ● {card.statusText}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {techItems.map((tech, index) => (
                <span
                  key={index}
                  className="bg-slate-900/90 border border-slate-700 text-slate-200 text-xs font-bold px-3 py-1.5 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="space-y-3 pt-1">
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="bg-slate-900/85 p-3 rounded-2xl border border-slate-700/60">
                  <div className="text-lg sm:text-xl font-black text-white">
                    {card.stat1Val}
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase mt-0.5">
                    {card.stat1Label}
                  </div>
                </div>
                <div className="bg-slate-900/85 p-3 rounded-2xl border border-slate-700/60">
                  <div className="text-lg sm:text-xl font-black text-primary">
                    {card.stat2Val}
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase mt-0.5">
                    {card.stat2Label}
                  </div>
                </div>
                <div className="bg-slate-900/85 p-3 rounded-2xl border border-slate-700/60">
                  <div className="text-lg sm:text-xl font-black text-amber-400">
                    {card.stat3Val}
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase mt-0.5">
                    {card.stat3Label}
                  </div>
                </div>
                <div className="bg-slate-900/85 p-3 rounded-2xl border border-slate-700/60">
                  <div className="text-lg sm:text-xl font-black text-sky-400">
                    {card.stat4Val}
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase mt-0.5">
                    {card.stat4Label}
                  </div>
                </div>
                <div className="bg-slate-900/85 p-3 rounded-2xl border border-slate-700/60">
                  <div className="text-lg sm:text-xl font-black text-purple-400">
                    {card.stat5Val}
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase mt-0.5">
                    {card.stat5Label}
                  </div>
                </div>
                <div className="bg-slate-900/85 p-3 rounded-2xl border border-slate-700/60">
                  <div className="text-lg sm:text-xl font-black text-emerald-300">
                    {card.stat6Val}
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase mt-0.5">
                    {card.stat6Label}
                  </div>
                </div>
              </div>

              {/* চলমান কাজ (Active Projects Live Bar) */}
              <div className="bg-slate-900/90 px-4 py-3 rounded-2xl border border-emerald-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    {card.stat7Label}
                  </span>
                </div>
                <span className="text-sm font-black text-emerald-400">
                  {card.stat7Val}
                </span>
              </div>
            </div>

            <a
              href={card.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white hover:bg-slate-100 text-slate-900 font-black text-xs uppercase tracking-wider py-3.5 px-5 rounded-xl flex items-center justify-center space-x-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>{card.btnText}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
