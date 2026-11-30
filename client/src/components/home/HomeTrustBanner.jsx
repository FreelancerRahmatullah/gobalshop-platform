import React from 'react';
import { Layers, ShieldCheck, Zap } from 'lucide-react';

export default function HomeTrustBanner() {
  return (
    <section className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="space-y-2">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-primary flex items-center justify-center">
          <Layers className="w-5 h-5" />
        </div>
        <h4 className="font-bold text-base">Clean & Scalable Architecture</h4>
        <p className="text-xs text-slate-400 leading-relaxed">
          Built with industry-standard MERN stack, modular APIs, and 90+ Google PageSpeed optimization.
        </p>
      </div>

      <div className="space-y-2">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-primary flex items-center justify-center">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <h4 className="font-bold text-base">100% Milestone & Code Ownership</h4>
        <p className="text-xs text-slate-400 leading-relaxed">
          Full GitHub repository access, transparent pricing, and secure international payments via SSLCommerz & Stripe.
        </p>
      </div>

      <div className="space-y-2">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-primary flex items-center justify-center">
          <Zap className="w-5 h-5" />
        </div>
        <h4 className="font-bold text-base">24/7 Dedicated Technical Support</h4>
        <p className="text-xs text-slate-400 leading-relaxed">
          Direct WhatsApp and Telegram communication with senior engineers for rapid bug fixes and server care.
        </p>
      </div>
    </section>
  );
}
