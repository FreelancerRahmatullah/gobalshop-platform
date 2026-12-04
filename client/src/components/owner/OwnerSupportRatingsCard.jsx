import React from "react";
import { Star, Trash2 } from "lucide-react";

export default function OwnerSupportRatingsCard({ ratings = [], onDeleteRating }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
      <h2 className="text-base font-black text-slate-900 flex items-center border-b border-slate-100 pb-4">
        <Star className="w-5 h-5 text-amber-500 fill-amber-500 mr-2" />
        Live Helpline Service Ratings & Issue Monitor ({ratings.length})
      </h2>

      {ratings.length === 0 ? (
        <p className="text-xs text-slate-400 py-6 text-center">
          No helpline service ratings submitted yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[380px] overflow-y-auto pr-1">
          {ratings.map((r) => (
            <div
              key={r._id}
              className={`p-4 rounded-2xl border space-y-2 ${
                r.rating <= 2
                  ? "bg-red-50/60 border-red-200"
                  : "bg-slate-50/70 border-slate-200/80"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-black text-slate-900">
                  Handled by: <span className="text-primary">{r.adminName}</span>
                </span>

                <div className="flex items-center space-x-1.5">
                  {r.isAutoRated ? (
                    <span className="bg-slate-200 text-slate-700 text-[10px] font-black px-2 py-0.5 rounded-full">
                      🤖 Auto Rating
                    </span>
                  ) : (
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full">
                      👤 Customer Rated
                    </span>
                  )}

                  {/* সাপোর্ট রেটিং ডিলিট বাটন */}
                  {onDeleteRating && (
                    <button
                      type="button"
                      onClick={() => onDeleteRating(r._id)}
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 cursor-pointer transition-colors"
                      title="Delete this rating"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="text-xs font-black text-amber-500">
                {"⭐".repeat(r.rating)} ({r.rating}/5)
              </div>

              <p className="text-xs text-slate-700 italic">
                "{r.feedback || "No written comment"}"
              </p>

              <p className="text-[10px] text-slate-400">
                Customer: {r.userName} ({r.userEmail}) •{" "}
                {new Date(r.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
