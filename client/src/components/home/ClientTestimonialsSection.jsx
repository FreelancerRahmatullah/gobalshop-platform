import React from "react";
import { Star, CheckCircle2, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Marcus Vance",
    role: "Founder, FinPulse SaaS (USA 🇺🇸)",
    project: "Full-Stack MERN Platform",
    review:
      "GobalShop.com delivered our multi-currency SaaS platform ahead of schedule. The code structure is super clean, well-documented, and passed our security audit effortlessly.",
  },
  {
    name: "Elena Rostova",
    role: "Product Lead, NordShop UK (🇬🇧)",
    project: "iOS & Android Commerce App",
    review:
      "Fastest engineering team we have worked with. Their milestone updates, instant WhatsApp communication, and post-launch server care gave us complete peace of mind.",
  },
  {
    name: "David Lindqvist",
    role: "CTO, CloudMetrics AB (Sweden 🇸🇪)",
    project: "Commercial Source Code License",
    review:
      "Purchased their enterprise starter kit and saved nearly two months of development time. Everything worked out of the box with Stripe and SSLCommerz ready.",
  },
];

export default function ClientTestimonialsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="inline-flex items-center space-x-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-black uppercase tracking-widest px-3.5 py-1 rounded-full">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span>Trusted Worldwide • 5.0★ Average Rating</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
          What International Founders Say
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Verified feedback from global startups, agencies, and enterprise buyers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-2xs flex flex-col justify-between space-y-5 relative"
          >
            <Quote className="w-7 h-7 text-emerald-100 absolute top-5 right-6" />

            <div className="space-y-3">
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <span className="inline-block bg-slate-100 text-slate-700 text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                {item.project}
              </span>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                "{item.review}"
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-black text-slate-900">{item.name}</h4>
                <span className="text-[11px] text-slate-500 font-medium block">
                  {item.role}
                </span>
              </div>
              <span className="inline-flex items-center text-[10px] font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <CheckCircle2 className="w-3 h-3 mr-1" /> Verified
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
