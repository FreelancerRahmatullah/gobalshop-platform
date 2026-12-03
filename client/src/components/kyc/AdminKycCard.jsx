import React, { useState } from 'react';
import { CheckCircle2, XCircle, MapPin, FileCheck, Eye } from 'lucide-react';

export default function AdminKycCard({ u, loadingId, onAction, onPreview }) {
  const [showRejectBox, setShowRejectBox] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const st = u.kycStatus || 'unverified';
  const isVerified = st === 'verified';
  const isPending = st === 'pending';
  const isRejected = st === 'rejected';

  const submitReject = () => {
    if (!rejectReason.trim()) {
      return alert('⚠️ Please write a clear reason why you are rejecting this ID.');
    }
    onAction(u._id, 'rejected', rejectReason.trim());
    setShowRejectBox(false);
    setRejectReason('');
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/80 bg-slate-50/40 space-y-4">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        {/* বাম পাশে: ডকুমেন্ট ছবি ও তথ্য */}
        <div className="flex items-start space-x-4">
          <div className="flex space-x-2 shrink-0">
            {u.nidImage ? (
              <button
                type="button"
                onClick={() => onPreview(u.nidImage)}
                className="relative w-20 h-24 rounded-xl overflow-hidden border border-slate-300 bg-white cursor-pointer"
              >
                <img src={u.nidImage} alt="Front ID" className="w-full h-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-slate-900/80 text-white text-[9px] font-bold py-0.5 flex items-center justify-center">
                  <Eye className="w-2.5 h-2.5 mr-0.5" /> Front
                </span>
              </button>
            ) : (
              <div className="w-20 h-24 rounded-xl border border-dashed border-slate-300 bg-white flex items-center justify-center text-[10px] text-slate-400 text-center p-1">
                No Front ID
              </div>
            )}

            {u.nidBackImage && (
              <button
                type="button"
                onClick={() => onPreview(u.nidBackImage)}
                className="relative w-20 h-24 rounded-xl overflow-hidden border border-slate-300 bg-white cursor-pointer"
              >
                <img src={u.nidBackImage} alt="Back ID" className="w-full h-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-slate-900/80 text-white text-[9px] font-bold py-0.5 flex items-center justify-center">
                  <Eye className="w-2.5 h-2.5 mr-0.5" /> Back
                </span>
              </button>
            )}
          </div>

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-black text-sm text-slate-900">{u.name}</h4>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-slate-900 text-white">
                {u.documentType || 'NID'}
              </span>
              <span
                className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${
                  isVerified
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : isPending
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : isRejected
                    ? 'bg-red-50 text-red-700 border-red-200'
                    : 'bg-slate-100 text-slate-500 border-slate-200'
                }`}
              >
                {st}
              </span>
            </div>

            <p className="text-xs text-slate-600">
              <span className="font-semibold">Email:</span> {u.email}
              {u.nidNumber && (
                <span className="ml-3 font-mono font-bold text-slate-900">
                  <FileCheck className="w-3 h-3 inline text-primary mr-0.5" />
                  ID: {u.nidNumber}
                </span>
              )}
            </p>

            {u.address && (
              <p className="text-[11px] text-slate-500 flex items-center">
                <MapPin className="w-3 h-3 text-slate-400 mr-1 shrink-0" />
                {u.address}, {u.zipCode}, {u.country}
              </p>
            )}

            {isRejected && u.kycRejectionReason && (
              <p className="text-[11px] font-bold text-red-600">
                Rejected Reason: "{u.kycRejectionReason}"
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {u.phone && (
                <a
                  href={`https://whatsapp.com{u.phone.replace(/\D/g, '')}&text=${encodeURIComponent(`Hello ${u.name}, verifying your GobalShop.com account.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-100 hover:bg-emerald-600 text-emerald-900 hover:text-white text-[11px] font-bold px-2.5 py-1 rounded-lg transition-colors"
                >
                  💬 WhatsApp: {u.phone}
                </a>
              )}
              {u.telegram && (
                <a
                  href={`https://t.me{u.telegram.replace(/^@/, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sky-100 hover:bg-sky-600 text-sky-900 hover:text-white text-[11px] font-bold px-2.5 py-1 rounded-lg transition-colors"
                >
                  ✈️ Telegram: {u.telegram}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* ডান পাশে: Approve / Reject / Revoke বাটন */}
        <div className="flex items-center gap-2 shrink-0 self-end xl:self-center">
          {isVerified ? (
            <div className="flex items-center space-x-2">
              <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-black px-3.5 py-2 rounded-xl inline-flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified</span>
              </span>
              <button
                type="button"
                onClick={() => setShowRejectBox(!showRejectBox)}
                className="text-[11px] font-bold text-slate-400 hover:text-red-600 px-2.5 py-2 rounded-xl hover:bg-red-50 cursor-pointer"
              >
                Revoke
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                disabled={loadingId === u._id || !u.nidImage}
                onClick={() => onAction(u._id, 'verified', '')}
                className="bg-primary hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer disabled:opacity-40"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve</span>
              </button>

              <button
                type="button"
                onClick={() => setShowRejectBox(!showRejectBox)}
                className="bg-white hover:bg-red-600 text-red-600 hover:text-white border border-red-200 text-xs font-bold px-3.5 py-2.5 rounded-xl inline-flex items-center space-x-1 cursor-pointer transition-colors"
              >
                <XCircle className="w-4 h-4" />
                <span>Reject</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Reject বাটনে ক্লিক করলে কারণ লেখার বক্স */}
      {showRejectBox && (
        <div className="pt-3 border-t border-red-200/80 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Write reason for rejection (e.g. Blurry NID front photo, name mismatch)..."
            className="w-full bg-white border border-red-300 rounded-xl px-3.5 py-2 text-xs focus:outline-hidden focus:border-red-500"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
          />
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              disabled={loadingId === u._id}
              onClick={submitReject}
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
            >
              Confirm Reject
            </button>
            <button
              type="button"
              onClick={() => setShowRejectBox(false)}
              className="bg-slate-200 text-slate-700 text-xs font-bold px-3 py-2 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
