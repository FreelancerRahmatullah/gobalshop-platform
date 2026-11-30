import React from 'react';
import { ShieldCheck, Lock, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';

export default function ProfileHeader({ profile, email }) {
  const status = profile.kycStatus || (profile.isProfileLocked ? 'pending' : 'unverified');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-emerald-400 flex items-center justify-center font-black text-xl">
            {(profile.name || 'U').charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 flex items-center space-x-2">
              <span>{profile.name}</span>
              {status === 'verified' && (
                <span className="inline-flex items-center text-[10px] font-black uppercase bg-emerald-100 text-emerald-700 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Admin Verified
                </span>
              )}
            </h1>
            <p className="text-xs text-slate-500">{email}</p>
          </div>
        </div>

        {status === 'verified' ? (
          <div className="bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified & Locked</span>
          </div>
        ) : status === 'pending' ? (
          <div className="bg-blue-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1.5">
            <Clock className="w-4 h-4 animate-pulse" />
            <span>Pending Admin Approval</span>
          </div>
        ) : (
          <div className="bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{status === 'rejected' ? 'Rejected — Re-submit ID' : 'Unverified Account'}</span>
          </div>
        )}
      </div>

      {status === 'verified' && (
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 text-xs text-emerald-900 flex items-start space-x-2.5">
          <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div><strong>Approved by Admin:</strong> Your identity has been verified and permanently locked.</div>
        </div>
      )}

      {status === 'pending' && (
        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 text-xs text-blue-900 flex items-start space-x-2.5">
          <Lock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div><strong>Under Review:</strong> Your NID/Passport has been locked and sent to our Admin team for manual verification. You will be marked Verified once approved.</div>
        </div>
      )}
            {status === 'rejected' && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-xs text-red-900 flex items-start space-x-2.5">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <strong>Verification Rejected by Admin!</strong> Your previous submission was rejected (either ID photo was unclear or WhatsApp verification code was not received from your registered number). Please re-verify your WhatsApp number below and send the code to our Customer Support WhatsApp (<strong>+8801774060159</strong>).
          </div>
        </div>
      )}

    </div>
  );
}
