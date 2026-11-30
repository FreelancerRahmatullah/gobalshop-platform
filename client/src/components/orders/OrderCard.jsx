import React, { useState } from 'react';
import { PackageCheck, Star, FileDown, XCircle } from 'lucide-react';
import { downloadOrderInvoice } from '../../utils/generateInvoice';
import OrderReviewForm from './OrderReviewForm';

export default function OrderCard({ order, user, onCancel }) {
  const [reviewingItem, setReviewingItem] = useState(null);

  const currentStatus = order.status || 'Pending';
  const isPending = currentStatus === 'Pending';
  const isProcessing = currentStatus === 'Processing';
  const isDelivered = currentStatus === 'Delivered' || order.isDelivered;
  const isCancelled = currentStatus === 'Cancelled';

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
      {isDelivered && (
        <div className="bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-5 py-2">
          NOTIFICATION: YOUR ORDER HAS BEEN DELIVERED! YOU CAN NOW DOWNLOAD INVOICE & LEAVE A REVIEW.
        </div>
      )}

      {isCancelled && (
        <div className="bg-red-500 text-white text-[10px] font-black uppercase tracking-wider px-5 py-2">
          ORDER CANCELLED BY CUSTOMER
        </div>
      )}

      <div className="p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-mono text-slate-400 block">Order Ref: #{order._id}</span>
            <span className="text-xs font-bold text-slate-700 mt-1 block">Method: {order.paymentMethod}</span>
          </div>

          <div className="sm:text-right space-y-2">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Total Cost</span>
              <span className="text-xl font-black text-slate-950">${Number(order.totalPrice).toFixed(2)}</span>
            </div>

            {isPending && (
              <button
                type="button"
                onClick={() => onCancel(order._id)}
                className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 text-[11px] font-bold px-3.5 py-1.5 rounded-lg inline-flex items-center space-x-1.5 cursor-pointer transition-colors"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Cancel Order</span>
              </button>
            )}

            {isDelivered && (
              <button
                type="button"
                onClick={() => downloadOrderInvoice(order, user)}
                className="bg-slate-900 hover:bg-primary text-white text-[11px] font-bold px-3.5 py-1.5 rounded-lg inline-flex items-center space-x-1.5 cursor-pointer transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Download PDF Invoice</span>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          {order.orderItems?.map((item, idx) => (
            <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70 p-3.5 rounded-xl border border-slate-100">
              <div className="flex items-center space-x-3">
                {item.image && <img src={item.image} alt="" className="w-11 h-11 rounded-lg object-cover border" />}
                <div>
                  <h4 className="text-xs font-bold text-slate-800">{item.title}</h4>
                  <span className="text-[11px] text-slate-500">Qty: {item.qty} • ${Number(item.price).toFixed(2)}</span>
                </div>
              </div>

              {isDelivered && item.product && (
                <button
                  type="button"
                  onClick={() => setReviewingItem({ productId: item.product, title: item.title })}
                  className="bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-bold px-3.5 py-2 rounded-lg inline-flex items-center space-x-1.5 cursor-pointer shrink-0"
                >
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>Write a Review</span>
                </button>
              )}
            </div>
          ))}
        </div>

        {reviewingItem && (
          <OrderReviewForm reviewingItem={reviewingItem} onClose={() => setReviewingItem(null)} />
        )}

        {!isCancelled && (
          <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[11px] font-bold">
            <div className={`py-2 rounded-lg ${isPending ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-slate-50 text-slate-400'}`}>
              1. Pending
            </div>
            <div className={`py-2 rounded-lg ${isProcessing ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-slate-50 text-slate-400'}`}>
              2. Processing (Locked)
            </div>
            <div className={`py-2 rounded-lg flex items-center justify-center space-x-1 ${isDelivered ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-slate-50 text-slate-400'}`}>
              <PackageCheck className="w-3.5 h-3.5" />
              <span>3. Delivered</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
