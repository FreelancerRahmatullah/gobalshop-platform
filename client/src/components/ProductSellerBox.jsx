import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, MessageCircle } from 'lucide-react';

export default function ProductSellerBox() {
  return (
    <div className="lg:col-span-3 bg-slate-50/80 rounded-lg p-4 border border-slate-100 flex flex-col justify-between space-y-5 text-xs">
      {/* ডেলিভারি ও সার্ভিস */}
      <div className="space-y-3">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Delivery & Service</div>
        
        <div className="flex items-start space-x-2.5">
          <Truck className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-slate-800">Global Standard & Instant</div>
            <div className="text-slate-500 text-[11px]">Digital or COD available</div>
          </div>
        </div>

        <div className="flex items-start space-x-2.5">
          <RotateCcw className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-slate-800">7 Days Easy Return</div>
            <div className="text-slate-500 text-[11px]">100% Buyer Protection</div>
          </div>
        </div>

        <div className="flex items-start space-x-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-slate-800">Official Warranty</div>
            <div className="text-slate-500 text-[11px]">Verified by GobalShop</div>
          </div>
        </div>
      </div>

      <hr className="border-slate-200/80" />

      {/* সেলার ইনফরমেশন */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] text-slate-400 block">Sold by</span>
            <span className="font-bold text-sm text-slate-900">GobalShop Official</span>
          </div>
          <a href="https://wa.me" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold flex items-center space-x-1">
            <MessageCircle className="w-3.5 h-3.5" /> <span>Chat Now</span>
          </a>
        </div>

        <div className="grid grid-cols-3 border border-slate-200 bg-white rounded-md divide-x divide-slate-200 text-center py-2">
          <div><span className="text-[10px] text-slate-400 block">Ratings</span><span className="text-sm font-black text-slate-800">98%</span></div>
          <div><span className="text-[10px] text-slate-400 block">On Time</span><span className="text-sm font-black text-slate-800">100%</span></div>
          <div><span className="text-[10px] text-slate-400 block">Response</span><span className="text-sm font-black text-slate-800">99%</span></div>
        </div>

        <Link to="/" className="block text-center text-primary font-bold pt-1 hover:underline uppercase text-[11px]">
          Go to Store
        </Link>
      </div>
    </div>
  );
}
