import React, { useState } from 'react';
import { Link2, Check } from 'lucide-react';

export default function AdminOrderRow({ order, updatingId, onStatusChange }) {
  const currentStatus = order.status || (order.isDelivered ? 'Delivered' : 'Pending');
  const [showLinkBox, setShowLinkBox] = useState(false);
  const [linkInput, setLinkInput] = useState(order.deliveryLink || '');

  const statusColors = {
    Pending: 'bg-amber-50 text-amber-700 border-amber-200',
    Processing: 'bg-blue-50 text-blue-700 border-blue-200',
    Delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Cancelled: 'bg-red-50 text-red-700 border-red-200',
  };

  const handleSaveDeliveryLink = () => {
    onStatusChange(order._id, 'Delivered', linkInput);
    setShowLinkBox(false);
  };

  return (
    <div className="py-3.5 space-y-2.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* বাম পাশে: অর্ডার ও কাস্টমার তথ্য */}
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-black bg-slate-900 text-white px-2 py-0.5 rounded">
              #{order._id.slice(-8).toUpperCase()}
            </span>
            <span className="text-xs font-bold text-slate-900">{order.user?.name || 'Customer'}</span>
            <span className="text-[11px] text-slate-400">({order.user?.email})</span>
          </div>

          <p className="text-xs text-slate-600 truncate">
            {(order.orderItems || []).map((i) => `${i.title} (x${i.qty || 1})`).join(', ')}
          </p>

          {order.deliveryLink && (
            <p className="text-[11px] text-emerald-700 font-semibold truncate">
              📦 Delivery File: <a href={order.deliveryLink} target="_blank" rel="noopener noreferrer" className="underline">{order.deliveryLink}</a>
            </p>
          )}
        </div>

        {/* ডান পাশে: দাম, ডেলিভারি লিংক বাটন ও স্ট্যাটাস সিলেক্টর */}
        <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
          <span className="text-sm font-black text-slate-900 mr-1">
            ${Number(order.totalPrice || 0).toFixed(2)}
          </span>

          <button
            type="button"
            onClick={() => setShowLinkBox(!showLinkBox)}
            className="p-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-primary border border-slate-200 cursor-pointer transition-colors"
            title="Attach Source Code / Drive Download Link"
          >
            <Link2 className="w-3.5 h-3.5" />
          </button>

          <select
            disabled={updatingId === order._id}
            value={currentStatus}
            onChange={(e) => {
              const val = e.target.value;
              onStatusChange(order._id, val, linkInput);
              if (val === 'Delivered' && !linkInput) setShowLinkBox(true);
            }}
            className={`text-xs font-black px-3 py-1.5 rounded-xl border cursor-pointer focus:outline-hidden ${
              statusColors[currentStatus] || 'bg-slate-100 text-slate-700'
            }`}
          >
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* ডেলিভারি ফাইল / গুগল ড্রাইভ লিংক বসানোর বক্স */}
      {showLinkBox && (
        <div className="flex flex-col sm:flex-row gap-2 bg-emerald-50/60 p-3 rounded-xl border border-emerald-200/80">
          <input
            type="url"
            placeholder="Paste Google Drive, GitHub Repo, or ZIP Download Link..."
            value={linkInput}
            onChange={(e) => setLinkInput(e.target.value)}
            className="w-full bg-white border border-emerald-200 rounded-lg px-3 py-1.5 text-xs focus:outline-hidden focus:border-primary"
          />
          <button
            type="button"
            onClick={handleSaveDeliveryLink}
            className="bg-primary hover:bg-emerald-600 text-white text-xs font-bold px-4 py-1.5 rounded-lg inline-flex items-center justify-center space-x-1 cursor-pointer shrink-0"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save & Deliver</span>
          </button>
        </div>
      )}
    </div>
  );
}
