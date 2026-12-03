import React from 'react';
import { ShieldCheck, Code2, Headset } from 'lucide-react';

export default function HomeTrustBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="bg-slate-100/90 border border-slate-200/90 rounded-3xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* ১ম কলাম */}
        <div className="flex items-start space-x-4">
          <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 text-primary flex items-center justify-center shrink-0 shadow-2xs">
            <Code2 className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-black text-slate-900">
              Clean & Scalable Architecture
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Built with industry-standard MERN stack, modular APIs, and 90+ Google PageSpeed optimization.
            </p>
          </div>
        </div>

        {/* ২য় কলাম */}
        <div className="flex items-start space-x-4">
          <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 text-sky-600 flex items-center justify-center shrink-0 shadow-2xs">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-black text-slate-900">
              100% Milestone & Code Ownership
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Full GitHub repository access, transparent pricing, and secure international payments via SSLCommerz & Stripe.
            </p>
          </div>
        </div>

        {/* ৩য় কলাম */}
        <div className="flex items-start space-x-4">
          <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 text-emerald-600 flex items-center justify-center shrink-0 shadow-2xs">
            <Headset className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-black text-slate-900">
              24/7 Dedicated Technical Support
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Direct WhatsApp and Telegram communication with senior engineers for rapid bug fixes and server care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
