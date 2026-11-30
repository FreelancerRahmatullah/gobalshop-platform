import React from 'react';
import { ShieldCheck, Zap, RefreshCw, MessageCircle } from 'lucide-react';
import PaymentSelector from '../components/PaymentSelector'; // নতুন ইম্পোর্ট

export default function ProductDetails() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        
        {/* Left: Product Image & Badges */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs aspect-video">
            <img 
              src="https://unsplash.com" 
              alt="Premium SaaS Boilerplate" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white border border-slate-100 p-3 rounded-xl">
              <Zap className="w-5 h-5 text-primary mx-auto mb-1" />
              <span className="text-[11px] font-bold text-slate-700 block">Instant Delivery</span>
            </div>
            <div className="bg-white border border-slate-100 p-3 rounded-xl">
              <ShieldCheck className="w-5 h-5 text-primary mx-auto mb-1" />
              <span className="text-[11px] font-bold text-slate-700 block">Secure Checkout</span>
            </div>
            <div className="bg-white border border-slate-100 p-3 rounded-xl">
              <RefreshCw className="w-5 h-5 text-primary mx-auto mb-1" />
              <span className="text-[11px] font-bold text-slate-700 block">Free 7-Day Updates</span>
            </div>
          </div>

          {/* Quick Chat Call-out */}
          <a 
            href="https://wa.me"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold py-3.5 px-6 rounded-xl transition-all flex items-center justify-center space-x-2 text-sm"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
            <span>Ask Questions via WhatsApp Before Buying</span>
          </a>
        </div>

        {/* Right: Unified Checkout Panel */}
        <div className="space-y-4">
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xs">
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Premium Web License</span>
            <h1 className="text-2xl font-black tracking-tight mt-1 mb-2">Premium SaaS Boilerplate (MERN Stack)</h1>
            <p className="text-slate-400 text-xs leading-relaxed">
              Accelerate your business deployment with a production-ready software engine. Optimized for speed, security, and global scale.
            </p>
          </div>
          
          {/* Injecting our custom payment selector with product price */}
          <PaymentSelector amount={49.00} />
        </div>

      </div>
    </div>
  );
}
