import React from "react";
import { ShoppingBag, Star, Trash2 } from "lucide-react";

export default function OwnerProductReviewsCard({ productReviews = [], onDeleteReview }) {
  const avgRating =
    productReviews.length > 0
      ? (
          productReviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) /
          productReviews.length
        ).toFixed(1)
      : "5.0";

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <h2 className="text-base font-black text-slate-900 flex items-center">
          <ShoppingBag className="w-5 h-5 text-primary mr-2" />
          Verified Product & Service Reviews ({productReviews.length})
        </h2>

        <span className="bg-amber-50 text-amber-800 border border-amber-200 text-xs font-black px-3 py-1 rounded-full inline-flex items-center space-x-1">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span>Avg. {avgRating} / 5.0</span>
        </span>
      </div>

      {productReviews.length === 0 ? (
        <p className="text-xs text-slate-400 py-6 text-center">
          No customer product reviews submitted yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[380px] overflow-y-auto pr-1">
          {productReviews.map((rev, idx) => (
            <div
              key={rev._id || idx}
              className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-slate-900 truncate">
                  {rev.productTitle}
                </span>

                <div className="flex items-center space-x-1.5 shrink-0">
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full">
                    ✅ Verified
                  </span>

                  {/* অপ্রাসঙ্গিক বা খারাপ রিভিউ ডিলিট বাটন */}
                  {onDeleteReview && rev._id && (
                    <button
                      type="button"
                      onClick={() => onDeleteReview(rev.productId, rev._id)}
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 cursor-pointer transition-colors"
                      title="Delete this review"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="text-xs font-black text-amber-500">
                {"⭐".repeat(Number(rev.rating || 5))} ({rev.rating}/5)
              </div>

              <p className="text-xs text-slate-700 italic">"{rev.comment}"</p>

              <p className="text-[10px] text-slate-400">
                Buyer: <strong className="text-slate-600">{rev.name}</strong> •{" "}
                {rev.createdAt ? new Date(rev.createdAt).toLocaleDateString() : "Verified Order"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
