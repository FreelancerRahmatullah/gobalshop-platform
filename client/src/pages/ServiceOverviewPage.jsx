import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Code2,
  Cpu,
  Layers,
  TrendingUp,
  ArrowLeft,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import { OUR_SERVICES_DOCS } from "../data/ourServicesData";
import useSeo from "../utils/useSeo";

const ICONS = {
  software: Code2,
  api: Cpu,
  saas: Layers,
  consulting: TrendingUp,
};

export default function ServiceOverviewPage() {
  const { slug } = useParams();
  const activeKey = OUR_SERVICES_DOCS[slug] ? slug : "software";
  const doc = OUR_SERVICES_DOCS[activeKey];
  const Icon = ICONS[activeKey];

  // ফুটার থেকে ক্লিক করলে পেজটি যেন একদম উপর থেকে ওপেন হয়
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

useSeo({
  title: 'Enterprise Software & Engineering Services',
  description: 'Custom MERN web development, mobile apps, API integration, and 24/7 management by GobalShop.com.',
  canonicalPath: window.location.pathname,
});
  
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link
        to="/"
        className="inline-flex items-center text-sm font-bold text-slate-600 hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to GobalShop Home
      </Link>

      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-12 shadow-xs space-y-8">
        {/* Top Header */}
        <div className="border-b border-slate-100 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-primary bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {doc.badge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {doc.title}
            </h1>
            <p className="text-sm text-slate-500">{doc.subtitle}</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-slate-900 text-emerald-400 flex items-center justify-center shrink-0 shadow-sm">
            <Icon className="w-7 h-7" />
          </div>
        </div>

        {/* শুধুমাত্র সিলেক্ট করা সার্ভিসটির বিস্তারিত বিবরণ */}
        <div className="space-y-6">
          {doc.sections.map((sec, idx) => (
            <div
              key={idx}
              className="bg-slate-50/60 p-6 rounded-2xl border border-slate-100 space-y-2"
            >
              <h3 className="text-base font-extrabold text-slate-900 flex items-center">
                <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" />
                {sec.heading}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed pl-6">
                {sec.text}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Action & Consultation Box */}
        <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-bold text-slate-900 text-sm">
              Ready to Start Your Project or Explore Live Packages?
            </h4>
            <p className="text-xs text-slate-600">
              100% milestone protection, verified source ownership & 24/7
              engineering support.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to={doc.ctaLink}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-5 py-3 rounded-xl inline-flex items-center space-x-2 transition-colors"
            >
              <span>{doc.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me! I would like to discuss ${encodeURIComponent(doc.title)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-emerald-600 text-white font-bold text-xs px-5 py-3 rounded-xl inline-flex items-center space-x-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Free Consultation</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
