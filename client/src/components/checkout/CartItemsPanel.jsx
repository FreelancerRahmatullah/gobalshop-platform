import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShieldCheck, Zap, Code2, ArrowLeft } from 'lucide-react';

export default function CartItemsPanel({ cartItems, updateQty, removeFromCart }) {
  return (
    <div className="space-y-5">
      {/* কার্ট আইটেম কার্ডসমূহ */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-800">
            Selected Items ({cartItems.length})
          </h2>
          <Link
            to="/digital-products"
            className="text-xs font-bold text-primary hover:underline inline-flex items-center space-x-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        <div className="divide-y divide-slate-100">
          {cartItems.map((item) => {
            const qty = item.qty || 1;
            return (
              <div
                key={item._id}
                className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                {/* প্রোডাক্ট ছবি ও নাম */}
                <div className="flex items-center space-x-4 min-w-0">
                  <img
                    src={item.image || '/logo.png'}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/logo.png';
                    }}
                    className="w-16 h-16 rounded-2xl object-contain p-1.5 border border-slate-200/80 bg-slate-50 shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      {item.category || 'Commercial License'}
                    </span>
                    <h3 className="text-sm font-black text-slate-900 mt-1 truncate">
                      {item.title}
                    </h3>
                    <p className="text-xs font-bold text-primary mt-0.5">
                      ${Number(item.price || 0).toFixed(2)} USD each
                    </p>
                  </div>
                </div>

                {/* কোয়ান্টিটি কন্ট্রোল ও ডিলিট বাটন */}
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  {typeof updateQty === 'function' && (
                    <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl p-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item._id, Math.max(1, qty - 1))}
                        className="p-1 text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-black text-slate-900">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item._id, qty + 1)}
                        className="p-1 text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <span className="text-sm font-black text-slate-900 w-20 text-right">
                    ${(Number(item.price || 0) * qty).toFixed(2)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item._id)}
                    className="p-2 rounded-xl bg-red-50/70 hover:bg-red-600 text-red-500 hover:text-white transition-colors cursor-pointer"
                    title="Remove Item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* বাম পাশের নিচের ফাঁকা অংশ পূরণকারী এন্টারপ্রাইজ ট্রাস্ট ও গ্যারান্টি কার্ড */}
      <div className="bg-slate-50/90 rounded-3xl border border-slate-200/80 p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex items-start space-x-3">
          <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-primary flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-900">Instant Access</h4>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              Download files & official PDF invoice right from your dashboard.
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-sky-600 flex items-center justify-center shrink-0">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-900">100% Ownership</h4>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              Full commercial license with clean, production-ready code.
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-emerald-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-900">24/7 Engineer Care</h4>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              Direct WhatsApp, Telegram & Live Helpline post-sale support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
