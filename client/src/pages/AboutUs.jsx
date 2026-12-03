import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Code2,
  Globe,
  Award,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Cpu,
  Lock,
  Zap,
} from "lucide-react";
import useSeo from "../utils/useSeo";

export default function AboutUs() {
  useSeo({
    title: "About Us — Software Engineering Studio",
    description:
      "Learn how GobalShop.com delivers secure, scalable web and mobile applications with 100% source code ownership.",
    keywords: "About GobalShop, Software Agency Bangladesh, Global Web Studio",
    canonicalPath: "/about",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* ১. টপ হিরো ব্যানার */}
      <section className="bg-slate-900 rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden shadow-xl border border-slate-800">
        <div className="max-w-3xl space-y-5 relative z-10">
          <span className="inline-flex items-center text-xs font-black uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-3.5 py-1.5 rounded-full">
            About GobalShop.com • Web & App Studio
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Engineering Scalable{" "}
            <span className="text-primary">Digital Solutions</span> for Global
            Businesses
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            GobalShop.com is a modern full-stack software engineering studio and
            digital asset marketplace. We empower startups, entrepreneurs, and
            enterprises with production-ready MERN stack web applications,
            cross-platform mobile apps, 24/7 server care, and verified
            commercial source codes.
          </p>
        </div>
      </section>

      {/* ২. আমাদের মূল লক্ষ্য ও পরিচয় (Who We Are & Our Mission) */}
      <section className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="bg-white rounded-3xl border border-slate-100 p-8 sm:p-10 shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-primary flex items-center justify-center">
            <Globe className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Who We Are</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Founded with a vision to bridge the gap between complex software
            engineering and fast business deployment,{" "}
            <strong>GobalShop.com</strong> eliminates the delays and risks of
            traditional outsourcing. Whether you need a custom e-commerce
            platform built from scratch or a battle-tested SaaS starter kit
            ready to launch today, our senior engineers deliver clean,
            maintainable, and high-converting code.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every project and digital asset on our platform follows strict
            international security standards, transparent milestone delivery,
            and 100% client intellectual property ownership.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 p-8 sm:p-10 shadow-xs space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-emerald-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            Why Global Clients Trust Us
          </h2>
          <ul className="space-y-3 text-sm text-slate-700 font-medium">
            <li className="flex items-start space-x-2.5">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>
                <strong>100% Source Code & Git Ownership:</strong> Full
                repository handover upon completion with zero vendor lock-in.
              </span>
            </li>
            <li className="flex items-start space-x-2.5">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>
                <strong>Verified KYC & AML Compliance:</strong> Strict identity
                verification and multi-currency international payment security
                (SSLCommerz, Stripe, PayPal & Crypto).
              </span>
            </li>
            <li className="flex items-start space-x-2.5">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>
                <strong>99.9% Uptime & Speed SLA:</strong> Optimized for 90+
                Google PageSpeed scores and enterprise cloud scalability.
              </span>
            </li>
            <li className="flex items-start space-x-2.5">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>
                <strong>Direct Engineer Support:</strong> Fast 1-on-1 assistance
                via WhatsApp and Telegram whenever you need it.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* ৩. আমাদের ৪টি মূল কাজের ক্ষেত্র */}
      <section className="bg-slate-100/70 rounded-3xl p-8 sm:p-10 border border-slate-200/80 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-primary">
            Core Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            What We Specialize In
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-2.5">
            <Code2 className="w-7 h-7 text-primary" />
            <h3 className="font-black text-slate-900 text-base">
              MERN Stack Web Apps
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Custom full-stack web applications, multi-vendor platforms, and
              real-time admin dashboards built with React, Node.js, and MongoDB.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-2.5">
            <Cpu className="w-7 h-7 text-primary" />
            <h3 className="font-black text-slate-900 text-base">
              iOS & Android Apps
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              High-performance cross-platform mobile applications engineered
              with React Native and Flutter, ready for App Store & Play Store.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-2.5">
            <Lock className="w-7 h-7 text-primary" />
            <h3 className="font-black text-slate-900 text-base">
              24/7 Server & Security
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Continuous VPS cloud monitoring, automated backups, malware
              protection, and technical SEO optimization for maximum uptime.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-2.5">
            <Zap className="w-7 h-7 text-primary" />
            <h3 className="font-black text-slate-900 text-base">
              Ready Source Codes
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Commercial-licensed SaaS kits, payment gateway modules, and Figma
              UI/UX design systems available for instant download.
            </p>
          </div>
        </div>
      </section>

      {/* ৪. নিচের কল-টু-অ্যাকশন (CTA) বক্স */}
      <section className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-2xl font-black">
            Ready to Build or Scale Your Digital Product?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Explore our service packages or talk directly with our lead engineer
            on WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 shrink-0">
          <Link
            to="/services"
            className="bg-primary hover:bg-emerald-600 text-white font-bold text-xs px-6 py-3.5 rounded-xl inline-flex items-center space-x-2 transition-colors"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="https://whatsapp.com."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs px-6 py-3.5 rounded-xl inline-flex items-center space-x-2 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#25D366]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
