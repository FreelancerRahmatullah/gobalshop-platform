import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Code2,
  Globe,
  Award,
  CheckCircle2,
  ArrowRight,
  Mail,
  MapPin,
} from "lucide-react";
import { getWhatsAppUrl, getTelegramUrl } from "../utils/contactLinks";
import { WhatsAppIcon, TelegramIcon } from "../components/SocialIcons";
import useSeo from "../utils/useSeo";

const STATS = [
  { label: "Projects Delivered", value: "120+" },
  { label: "Countries Served", value: "15+" },
  { label: "Uptime & Security SLA", value: "99.9%" },
  { label: "Verified Client Rating", value: "5.0 ★" },
];

const CORE_PILLARS = [
  {
    title: "Production-Grade Architecture",
    desc: "Every line of MERN stack and mobile code follows modular, scalable, and clean engineering standards ready for enterprise traffic.",
    icon: Code2,
  },
  {
    title: "Zero-Trust Security & KYC",
    desc: "Built-in firewall protection, encrypted multi-currency payments, and strict NDA compliance to protect your intellectual property.",
    icon: ShieldCheck,
  },
  {
    title: "Global Timezone Alignment",
    desc: "Seamless daily progress updates and rapid response across US, UK, European, and APAC timezones via WhatsApp, Telegram & Live Chat.",
    icon: Globe,
  },
];

export default function AboutUs() {
  useSeo({
    title: "About Us — Global Full-Stack Engineering & Digital Studio",
    description:
      "Learn about GobalShop.com's mission, engineering standards, security compliance, and global software delivery team.",
    canonicalPath: "/about",
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-12">
      {/* হিরো সেকশন */}
      <div className="bg-gradient-to-br from-slate-50 via-white to-emerald-50/80 rounded-3xl p-8 sm:p-14 border border-slate-200/90 shadow-xs text-center space-y-5">
        <span className="inline-flex items-center space-x-1.5 bg-emerald-50 text-primary border border-emerald-200 text-[10px] font-black uppercase tracking-widest px-3.5 py-1 rounded-full">
          <Award className="w-3.5 h-3.5" />
          <span>About GobalShop.com Studio</span>
        </span>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight max-w-3xl mx-auto leading-tight">
          Engineering Scalable Digital Products for{" "}
          <span className="text-primary">Global Founders</span>
        </h1>

        <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          GobalShop.com is an international full-stack software agency and commercial digital asset studio. We help startups, SaaS founders, and enterprises launch faster with custom MERN applications, mobile apps, and battle-tested source codes.
        </p>

        {/* ৪টি এন্টারপ্রাইজ পরিসংখ্যান */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 max-w-4xl mx-auto">
          {STATS.map((st, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs"
            >
              <span className="text-2xl sm:text-3xl font-black text-slate-900 block">
                {st.value}
              </span>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                {st.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ৩টি মূল ইঞ্জিনিয়ারিং স্তম্ভ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CORE_PILLARS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-slate-200/80 p-7 shadow-2xs space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-primary flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* মিশন ও সরাসরি যোগাযোগ কার্ড */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-[11px] font-black uppercase tracking-widest text-primary">
            Our Commitment & Compliance
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Transparent Milestones & 100% Source Code Ownership
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Unlike traditional agencies that lock clients into proprietary systems, every custom project and digital asset on GobalShop.com gives you complete, unencrypted repository access and lifetime commercial usage rights.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs font-bold text-slate-700">
            <span className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" /> Strict NDA & IP Protection
            </span>
            <span className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" /> Official PDF Tax Invoices
            </span>
            <span className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" /> Multi-Currency SSL Checkout
            </span>
            <span className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" /> Free Post-Launch Bug Warranty
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-50 rounded-2xl border border-slate-200/80 p-6 space-y-4">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
            Direct Executive Desk
          </h3>

          <div className="space-y-2 text-xs text-slate-600">
            <p className="flex items-center">
              <Mail className="w-4 h-4 text-primary mr-2 shrink-0" />
              <span>support@gobalshop.com</span>
            </p>
            <p className="flex items-center">
              <MapPin className="w-4 h-4 text-primary mr-2 shrink-0" />
              <span>Global Remote Engineering Hub (24/7 Operations)</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <a
              href={getWhatsAppUrl("Hello GobalShop.com Executive Team! I would like to discuss a partnership or project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-black py-3 px-4 rounded-xl inline-flex items-center justify-center space-x-1.5 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <a
              href={getTelegramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#229ED9] hover:bg-[#1b8cc2] text-white text-xs font-black py-3 px-4 rounded-xl inline-flex items-center justify-center space-x-1.5 transition-colors"
            >
              <TelegramIcon className="w-4 h-4" />
              <span>Telegram</span>
            </a>
          </div>

          <Link
            to="/services"
            className="w-full bg-slate-900 hover:bg-primary text-white text-xs font-black py-3 px-4 rounded-xl flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
