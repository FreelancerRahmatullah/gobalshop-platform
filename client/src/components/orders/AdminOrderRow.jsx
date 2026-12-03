import React from 'react';
import { FileText, Lock } from 'lucide-react';
import { downloadOrderInvoice } from '../../utils/generateInvoice';

export default function AdminOrderRow({ order, updatingId, onStatusChange }) {
  const currentStatus = order.status || (order.isDelivered ? 'Delivered' : 'Pending');
  const isCancelled = currentStatus === 'Cancelled';
  const isDelivered = currentStatus === 'Delivered';
  const items = order.orderItems || [];
  const firstItem = items[0];
  const extraCount = items.length - 1;

  return (
    <div className="py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 hover:bg-slate-50/70 px-3 rounded-xl transition-colors">
      {/* বাম পাশে: অর্ডার আইডি, কাস্টমার ও পণ্যের সংক্ষিপ্ত বিবরণ */}
      <div className="space-y-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono font-black text-xs bg-slate-900 text-white px-2 py-0.5 rounded">
            #{order._id.slice(-6).toUpperCase()}
          </span>
          <span className="text-[10px] font-bold text-slate-400">
            {new Date(order.createdAt).toLocaleDateString()}
          </span>
          <span
            className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${
              order.isPaid
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}
          >
            {order.isPaid ? 'PAID' : 'UNPAID'} ({order.paymentMethod})
          </span>
        </div>

        <div className="text-xs font-bold text-slate-900 truncate">
          Customer: {order.user?.name || 'Customer'}{' '}
          <span className="text-slate-400 font-normal">
            ({order.user?.email || 'No Email'})
          </span>
        </div>

        <div
          className="text-[11px] text-slate-600 truncate max-w-xl"
          title={items.map((i) => `${i.title} (x${i.qty})`).join(', ')}
        >
          <strong className="text-slate-700">Item:</strong>{' '}
          {firstItem ? `${firstItem.title} (x${firstItem.qty || 1})` : 'Digital Service'}
          {extraCount > 0 && (
            <span className="ml-1.5 bg-slate-200 text-slate-800 text-[10px] font-black px-1.5 py-0.5 rounded">
              +{extraCount} more
            </span>
          )}
        </div>
      </div>

      {/* ডান পাশে: অ্যামাউন্ট, ইনভয়েস ও স্ট্যাটাস ড্রপডাউন */}
      <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0">
        <div className="text-right">
          <span className="text-[9px] font-bold uppercase text-slate-400 block">Total</span>
          <span className="text-sm font-black text-slate-900">
            ${Number(order.totalPrice || 0).toFixed(2)}
          </span>
        </div>

        {isDelivered && (
          <button
            type="button"
            onClick={() => downloadOrderInvoice(order)}
            className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold px-2.5 py-1.5 rounded-lg inline-flex items-center space-x-1 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-primary" />
            <span>Invoice</span>
          </button>
        )}

        {isCancelled ? (
          <span className="bg-red-50 border border-red-200 text-red-700 text-[11px] font-black px-3 py-1.5 rounded-xl inline-flex items-center space-x-1">
            <Lock className="w-3 h-3" />
            <span>Cancelled</span>
          </span>
        ) : (
          <select
            disabled={updatingId === order._id}
            value={currentStatus}
            onChange={(e) => onStatusChange(order._id, e.target.value)}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border cursor-pointer focus:outline-hidden ${
              isDelivered
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : currentStatus === 'Processing'
                ? 'bg-blue-50 border-blue-200 text-blue-800'
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}
          >
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        )}
      </div>
    </div>
  );
}
