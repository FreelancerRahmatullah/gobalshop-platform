import React from 'react';
import { ShieldCheck, Clock, CheckCircle2, Phone, Send, MapPin, FileCheck } from 'lucide-react';
import { getWhatsAppUrl, getTelegramUrl } from '../../utils/contactLinks';
import { WhatsAppIcon, TelegramIcon } from '../SocialIcons';

export default function VerifiedStatusCard({ profile }) {
  const isVerified = profile.kycStatus === 'verified';
  const rawDoc = profile.nidNumber || '';
  const maskedDoc =
    rawDoc.length > 5
      ? `${rawDoc.slice(0, 4)}****${rawDoc.slice(-2)}`
      : rawDoc || 'Verified';

  return (
    <div
      className={`rounded-3xl p-6 sm:p-8 border space-y-6 ${
        isVerified
          ? 'bg-gradient-to-br from-emerald-50/70 via-white to-slate-50 border-emerald-200/80'
          : 'bg-gradient-to-br from-amber-50/70 via-white to-slate-50 border-amber-200/80'
      }`}
    >
      {/* উপরের স্ট্যাটাস হেডার */}
      <div className="flex items-center space-x-3.5 border-b border-slate-200/70 pb-5">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
            isVerified ? 'bg-primary text-white shadow-sm' : 'bg-amber-500 text-white shadow-sm'
          }`}
        >
          {isVerified ? <ShieldCheck className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
        </div>
        <div>
          <span
            className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
              isVerified ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
            }`}
          >
            {isVerified ? 'KYC Level 2 • Identity Verified' : 'Compliance Review in Progress'}
          </span>
          <h3 className="text-lg font-black text-slate-900 mt-1">
            {isVerified ? 'Verified Account Credentials' : 'Documents Submitted for Review'}
          </h3>
        </div>
      </div>

      {/* ভেরিফাইড তথ্যের গ্রিড */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/70 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Legal Name</span>
          <span className="font-black text-slate-900 text-sm mt-0.5 block">{profile.name}</span>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/70 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center">
            <FileCheck className="w-3 h-3 text-primary mr-1" /> {profile.documentType || 'NID'} Number
          </span>
          <span className="font-mono font-black text-slate-900 text-sm mt-0.5 block">
            {maskedDoc}
          </span>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/70 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center">
            <Phone className="w-3 h-3 text-emerald-600 mr-1" /> Verified Mobile
          </span>
          <span className="font-bold text-slate-900 text-sm mt-0.5 block">
            {profile.phone || 'Not Provided'}
          </span>
        </div>

        {profile.telegram && (
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200/70 shadow-2xs">
            <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center">
              <Send className="w-3 h-3 text-sky-600 mr-1" /> Telegram Handle
            </span>
            <span className="font-bold text-slate-900 text-sm mt-0.5 block">{profile.telegram}</span>
          </div>
        )}

        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/70 shadow-2xs sm:col-span-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center">
            <MapPin className="w-3 h-3 text-primary mr-1" /> Verified Address
          </span>
          <span className="font-bold text-slate-800 mt-0.5 block">
            {profile.address}, {profile.zipCode}, {profile.country}
          </span>
        </div>
      </div>

      {/* নিচে: সাপোর্ট ও ওনার কন্টাক্ট বাটন (আসল আইকনসহ) */}
      <div className="pt-4 border-t border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-slate-600">
        <span className="flex items-center font-semibold">
          <CheckCircle2 className="w-4 h-4 text-primary mr-1.5 shrink-0" />
          {isVerified
            ? 'Documents encrypted & locked. Need changes? Contact Owner:'
            : 'Our team typically completes verification within 1–6 hours.'}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={getWhatsAppUrl(`Hello GobalShop Owner, my email is ${profile.email}. I need help with my verified profile.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1.5 transition-colors shadow-2xs"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <a
            href={getTelegramUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#229ED9] hover:bg-[#1b8cc2] text-white font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1.5 transition-colors shadow-2xs"
          >
            <TelegramIcon className="w-3.5 h-3.5" />
            <span>Telegram</span>
          </a>
        </div>
      </div>
    </div>
  );
}
