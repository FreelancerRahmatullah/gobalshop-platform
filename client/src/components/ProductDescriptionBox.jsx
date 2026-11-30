import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';

export default function ProductDescriptionBox({ product }) {
  return (
    <div className="mt-6 bg-white rounded-xl border border-slate-200/80 shadow-2xs p-6 sm:p-8 space-y-8">
      <div>
        <h2 className="text-base font-bold text-slate-900 bg-slate-50 px-4 py-2.5 rounded-lg border-l-4 border-primary mb-4">
          Product details of {product.title}
        </h2>
        
        <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line px-2">
          {product.description}
        </div>

        <ul className="mt-6 space-y-2 text-xs text-slate-600 px-2">
          <li className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <span>100% Authentic & Verified Global Product / Service License.</span>
          </li>
          <li className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <span>24/7 Priority Customer Support via WhatsApp & Telegram.</span>
          </li>
          <li className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <span>Supports Visa, Mastercard, PayPal, Crypto & Cash on Delivery.</span>
          </li>
        </ul>
      </div>

      {/* Authorization Certificate ব্যানার */}
      <div className="border-2 border-amber-200/80 bg-gradient-to-br from-amber-50/50 via-white to-emerald-50/40 rounded-2xl p-6 sm:p-10 text-center max-w-3xl mx-auto shadow-xs">
        <div className="flex justify-center mb-3">
          <div className="bg-amber-100 p-3 rounded-full border border-amber-300">
            <Award className="w-10 h-10 text-amber-600" />
          </div>
        </div>
        <div className="text-xs font-bold uppercase tracking-widest text-amber-700 mb-1">GobalShop.com Verified Partner</div>
        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-4">Authorization Certificate</h3>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
          This certifies that <strong>GobalShop.com</strong> is an officially verified global distributor and service provider. Customers purchasing through this platform receive 100% genuine products and full warranty protection.
        </p>
      </div>
    </div>
  );
}
