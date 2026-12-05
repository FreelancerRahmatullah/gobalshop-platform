import React, { useState } from "react";
import {
  FileText,
  Star,
  XCircle,
  CheckCircle2,
  Clock,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { downloadOrderInvoice } from "../../utils/generateInvoice";
import { getWhatsAppUrl } from "../../utils/contactLinks";
import { WhatsAppIcon } from "../SocialIcons";
import OrderReviewForm from "./OrderReviewForm";

export default function OrderCard({ order, onCancelOrder, onReviewSuccess }) {
  const [reviewItem, setReviewItem] = useState(null);
  const [reviewedKeys, setReviewedKeys] = useState({});

  const status = order.status || (order.isDelivered ? "Delivered" : "Pending");
  const isPending = status === "Pending";
  const isProcessing = status === "Processing";
  const isDelivered = status === "Delivered";
  const isCancelled = status === "Cancelled";
  const shortOrderId = order._id.slice(-8).toUpperCase();

  const statusBadge =
    {
      Pending: "bg-amber-50 text-amber-700 border-amber-200",
      Processing: "bg-blue-50 text-blue-700 border-blue-200",
      Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
      Cancelled: "bg-red-50 text-red-700 border-red-200",
    }[status] || "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs hover:shadow-md transition-all space-y-5">
      {/* টপ বার: শর্ট অর্ডার আইডি, তারিখ, স্ট্যাটাস ব্যাজ ও অ্যামাউন্ট */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono font-black text-xs bg-slate-900 text-white px-2.5 py-1 rounded-lg">
              #{shortOrderId}
            </span>
            <span
              className={`text-[11px] font-black px-3 py-0.5 rounded-full border ${statusBadge}`}
            >
              {status}
            </span>
            <span className="text-[11px] text-slate-400 font-semibold">
              •{" "}
              {new Date(order.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium">
            Payment:{" "}
            <strong className="text-slate-700">{order.paymentMethod}</strong>{" "}
            {order.couponCode && (
              <span className="ml-1.5 text-emerald-600 font-bold">
                (Promo: {order.couponCode})
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
          <div className="text-left sm:text-right mr-1">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">
              Total Paid
            </span>
            <span className="text-xl font-black text-slate-900">
              ${Number(order.totalPrice || 0).toFixed(2)}
            </span>
          </div>

          {/* চলমান অর্ডারে সরাসরি অর্ডার আইডিসহ WhatsApp আপডেট বাটন */}
          {(isPending || isProcessing) && (
            <a
              href={getWhatsAppUrl(
                `Hello GobalShop Support! I would like an update on my order #${shortOrderId}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366]/15 hover:bg-[#25D366] text-[#15803d] hover:text-white border border-[#25D366]/30 text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center space-x-1.5 transition-colors"
              title="Ask Order Update on WhatsApp"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>Ask Update</span>
            </a>
          )}

          {/* অ্যাডমিন ডেলিভারি লিংক দিলে কাস্টমারের জন্য সবুজ Download Files বাটন দেখাবে */}
          {isDelivered && order.deliveryLink && (
            <a
              href={order.deliveryLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-emerald-600 text-white text-xs font-black px-3.5 py-2 rounded-xl inline-flex items-center space-x-1.5 transition-colors shadow-2xs"
            >
              <span>📦 Download Files</span>
            </a>
          )}

          {isDelivered && (
            <button
              type="button"
              onClick={() => downloadOrderInvoice(order)}
              className="bg-slate-900 hover:bg-primary text-white text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>PDF Invoice</span>
            </button>
          )}

          {isPending && onCancelOrder && (
            <button
              type="button"
              onClick={() => onCancelOrder(order._id)}
              className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center space-x-1 cursor-pointer transition-colors"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </div>

      {/* অর্ডার করা প্রোডাক্ট বা সার্ভিস লিস্ট (Broken Image সুরক্ষাসহ) */}
      <div className="space-y-3">
        {(order.orderItems || []).map((item, idx) => {
          const isThisReviewOpen =
            reviewItem?._id === item._id && reviewItem?.title === item.title;
          return (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70 p-3.5 rounded-2xl border border-slate-100"
            >
              <div className="flex items-center space-x-3.5 min-w-0">
                <img
                  src={item.image || "/logo.png"}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/logo.png";
                  }}
                  className="w-12 h-12 rounded-xl object-contain p-1 border border-slate-200 shrink-0 bg-white"
                />
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {item.title}
                  </h4>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Qty: {item.qty || 1} × ${Number(item.price || 0).toFixed(2)}
                  </span>
                </div>
              </div>
              {isDelivered &&
                (reviewedKeys[`${order._id}-${idx}`] || item.isReviewed ? (
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-black px-3.5 py-2 rounded-xl inline-flex items-center justify-center space-x-1 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Reviewed ✓</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setReviewItem(
                        isThisReviewOpen ? null : { ...item, _itemIdx: idx },
                      )
                    }
                    className="bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-black px-3.5 py-2 rounded-xl inline-flex items-center justify-center space-x-1 cursor-pointer shrink-0 transition-colors"
                  >
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>
                      {isThisReviewOpen ? "Close Review" : "Write a Review"}
                    </span>
                  </button>
                ))}
            </div>
          );
        })}
      </div>

      {/* ৩-ধাপের লাইভ প্রোগ্রেস ট্র্যাকার */}
      {!isCancelled ? (
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div
            className={`p-2.5 rounded-xl border text-center text-[11px] font-bold flex items-center justify-center space-x-1.5 ${
              isPending || isProcessing || isDelivered
                ? "bg-amber-50/60 border-amber-300 text-amber-900"
                : "bg-slate-50 border-slate-200 text-slate-400"
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>1. Pending</span>
          </div>

          <div
            className={`p-2.5 rounded-xl border text-center text-[11px] font-bold flex items-center justify-center space-x-1.5 ${
              isProcessing || isDelivered
                ? "bg-blue-50/60 border-blue-300 text-blue-900"
                : "bg-slate-50 border-slate-200 text-slate-400"
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span>2. Processing</span>
          </div>

          <div
            className={`p-2.5 rounded-xl border text-center text-[11px] font-bold flex items-center justify-center space-x-1.5 ${
              isDelivered
                ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                : "bg-slate-50 border-slate-200 text-slate-400"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>3. Delivered</span>
          </div>
        </div>
      ) : (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-center text-xs font-bold text-red-700">
          ❌ This order was cancelled.
        </div>
      )}

      {isDelivered && reviewItem && (
        <div className="pt-3 border-t border-slate-100">
          <OrderReviewForm
            order={order}
            item={reviewItem}
            onClose={() => setReviewItem(null)}
            onSuccess={() => {
              setReviewedKeys((prev) => ({
                ...prev,
                [`${order._id}-${reviewItem._itemIdx}`]: true,
              }));
              setReviewItem(null);
              if (onReviewSuccess) onReviewSuccess();
            }}
          />
        </div>
      )}

      {isDelivered && (
        <div className="flex items-center justify-between text-[11px] text-emerald-700 bg-emerald-50/60 px-3.5 py-2 rounded-xl border border-emerald-200/70">
          <span className="flex items-center font-bold">
            <ShieldCheck className="w-4 h-4 mr-1.5 text-primary shrink-0" />
            Completed & Verified Delivery — Official Invoice & Review Unlocked
          </span>
        </div>
      )}
    </div>
  );
}
