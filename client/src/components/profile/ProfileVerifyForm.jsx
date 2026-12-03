import React from 'react';
import { ShieldCheck, AlertTriangle, Phone, Send } from 'lucide-react';
import DocumentPhotoCapture from './DocumentPhotoCapture';
import CountrySelect from './CountrySelect';
import VerifiedStatusCard from './VerifiedStatusCard';

export default function ProfileVerifyForm({
  profile,
  setProfile,
  handleFormSubmit,
  saving,
  locked,
}) {
  // প্রোফাইল লক বা ভেরিফাইড হয়ে গেলে আর ফর্ম ও বাটন না দেখিয়ে প্রফেশনাল স্ট্যাটাস কার্ড দেখাবে
  if (locked || profile.kycStatus === 'verified' || profile.kycStatus === 'pending') {
    return <VerifiedStatusCard profile={profile} />;
  }

  const docType = profile.documentType || 'NID';
  const isRejected = profile.kycStatus === 'rejected';

  const docLabels = {
    NID: { number: 'NID Number', front: 'NID - Front Side (Required)', back: 'NID - Back Side (Required)' },
    Passport: { number: 'Passport Number', front: 'Passport - Bio Page (Required)', back: 'Passport - Address/Back Page (Optional)' },
    'Driving Licence': { number: 'Licence Number', front: 'Driving Licence - Front Side (Required)', back: 'Driving Licence - Back Side (Required)' },
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      {isRejected && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start space-x-3 text-xs text-red-900">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="block text-sm text-red-800">
              Verification Rejected by Admin
            </strong>
            <p className="font-semibold text-red-700 bg-white/80 px-3 py-2 rounded-xl border border-red-200/80">
              Reason: {profile.kycRejectionReason || 'Document photo was unclear or information did not match.'}
            </p>
            <p className="text-[11px] text-red-600">
              Please correct the issue above and re-submit your clear ID photos.
            </p>
          </div>
        </div>
      )}



      {/* ডকুমেন্ট টাইপ সিলেক্টর */}
      <div className="space-y-2">
        <label className="text-[11px] font-bold text-slate-500 uppercase block">
          Step 1: Select Verification Document Type
        </label>
        <div className="grid grid-cols-3 gap-3">
          {['NID', 'Passport', 'Driving Licence'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setProfile((prev) => ({ ...prev, documentType: type }))}
              className={`py-3 px-3 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                docType === type
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-primary'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* নাম ও ইমেইল */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
            Full Legal Name (As Per {docType})
          </label>
          <input
            type="text"
            required
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold text-slate-900 focus:outline-hidden focus:border-primary"
            value={profile.name || ''}
            onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
            Verified Email Address
          </label>
          <input
            type="email"
            disabled
            className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-sm font-bold text-slate-500"
            value={profile.email || ''}
          />
        </div>
      </div>

      {/* WhatsApp ও Telegram কন্টাক্ট */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase flex items-center mb-1">
            <Phone className="w-3 h-3 text-emerald-600 mr-1" /> Mobile / WhatsApp Number
          </label>
          <input
            type="tel"
            required
            placeholder="+88017XXXXXXXX"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold text-slate-900 focus:outline-hidden focus:border-primary"
            value={profile.phone || ''}
            onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))}
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase flex items-center mb-1">
            <Send className="w-3 h-3 text-sky-600 mr-1" /> Telegram Username (Optional)
          </label>
          <input
            type="text"
            placeholder="@username"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold text-slate-900 focus:outline-hidden focus:border-primary"
            value={profile.telegram || ''}
            onChange={(e) => setProfile((prev) => ({ ...prev, telegram: e.target.value }))}
          />
        </div>
      </div>

      {/* ঠিকানা */}
      <div>
        <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
          Full Street Address
        </label>
        <input
          type="text"
          required
          placeholder="House/Village, Road, Thana, District"
          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold text-slate-900 focus:outline-hidden focus:border-primary"
          value={profile.address || ''}
          onChange={(e) => setProfile((prev) => ({ ...prev, address: e.target.value }))}
        />
      </div>

      {/* জিপ কোড, দেশ ও ডকুমেন্ট নম্বর */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
            Zip / Postal Code
          </label>
          <input
            type="text"
            required
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold text-slate-900 focus:outline-hidden focus:border-primary"
            value={profile.zipCode || ''}
            onChange={(e) => setProfile((prev) => ({ ...prev, zipCode: e.target.value }))}
          />
        </div>

        <CountrySelect
          value={profile.country || 'Bangladesh'}
          onChange={(val) => setProfile((prev) => ({ ...prev, country: val }))}
        />

        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
            {docLabels[docType].number}
          </label>
          <input
            type="text"
            required
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-mono font-bold text-slate-900 uppercase focus:outline-hidden focus:border-primary"
            value={profile.nidNumber || ''}
            onChange={(e) => setProfile((prev) => ({ ...prev, nidNumber: e.target.value }))}
          />
        </div>
      </div>

      {/* ডকুমেন্ট ছবি আপলোড */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DocumentPhotoCapture
          label={docLabels[docType].front}
          image={profile.nidImage}
          onChange={(img) => setProfile((prev) => ({ ...prev, nidImage: img }))}
        />
        <DocumentPhotoCapture
          label={docLabels[docType].back}
          image={profile.nidBackImage}
          onChange={(img) => setProfile((prev) => ({ ...prev, nidBackImage: img }))}
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="w-full btn-primary py-4 text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer"
      >
        <ShieldCheck className="w-4 h-4" />
        <span>{saving ? 'Submitting Verification...' : 'Submit Identity for Admin Approval'}</span>
      </button>
    </form>
  );
}
