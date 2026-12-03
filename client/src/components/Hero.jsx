import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  ShieldCheck,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import useSeo from "../utils/useSeo";
import { getWhatsAppUrl } from "../utils/contactLinks";
import HeroTechCard from "./home/HeroTechCard";

export default function Hero() {
  // হোমপেজের ডাইনামিক SEO সেট করা হচ্ছে
  useSeo({
    title: "Full-Stack Web, App & Digital Asset Studio",
    description:
      "Custom MERN stack web development, iOS & Android mobile apps, 24/7 server maintenance, technical SEO, and instant-download commercial source codes.",
    keywords:
      "GobalShop, MERN Web Development, Mobile App Studio, SaaS Source Code, Digital Assets",
    canonicalPath: "/",
  });

  // অ্যাডমিন প্যানেল থেকে সেভ করা ব্যানার ও টেক কার্ডের তথ্য লোড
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
      savedCard.whatsappLink && savedCard.whatsappLink.startsWith("https://wa.me")
        ? savedCard.whatsappLink
        : getWhatsAppUrl("Hello GobalShop.com! I want a free 15-min technical consultation for my project."),
  };

  const techItems = card.techList
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
      <div
        className="bg-gradient-to-br from-slate-50 via-white to-emerald-50/70 rounded-3xl p-8 sm:p-12 lg:p-14 text-slate-900 relative overflow-hidden shadow-xs border border-slate-200/90"
        style={
          banners.homeHero
            ? {
                backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.90), rgba(248, 250, 252, 0.93)), url(${banners.homeHero})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* বাম পাশে: মূল ভ্যালু প্রপোজিশন */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-bold px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Global Full-Stack Engineering & Digital Asset Studio</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-black tracking-tight leading-[1.12] text-slate-900">
              We Build Scalable{" "}
              <span className="text-primary">Web Apps, Mobile Apps</span> & SaaS
              Platforms
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              From custom MERN stack development and iOS/Android apps to 24/7
              server management and ready-to-launch source codes—everything your
              business needs to scale globally.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/services"
                className="bg-primary hover:bg-emerald-600 text-white font-bold text-sm px-7 py-4 rounded-xl inline-flex items-center space-x-2 shadow-sm transition-transform hover:scale-[1.02]"
              >
                <span>Explore Engineering Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/digital-products"
                className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold text-sm px-7 py-4 rounded-xl inline-flex items-center space-x-2 shadow-2xs transition-colors"
              >
                <Code2 className="w-4 h-4 text-primary" />
                <span>Ready-to-Use Source Codes</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-200/80 text-xs font-bold text-slate-700">
              <span className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" />
                100% Source Ownership
              </span>
              <span className="flex items-center">
                <ShieldCheck className="w-4 h-4 text-primary mr-2 shrink-0" />
                Milestone Protection
              </span>
              <span className="flex items-center">
                <MessageSquare className="w-4 h-4 text-sky-600 mr-2 shrink-0" />
                24/7 Priority Support
              </span>
            </div>
          </div>

          {/* ডান পাশে: আলাদা HeroTechCard কম্পোনেন্ট */}
          <HeroTechCard
            card={card}
            techItems={techItems}
            bgImage={banners.homeTechCard}
          />
        </div>
      </div>
    </section>
  );
}
