import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function ProfileHeader({ profile, email }) {
  const isVerified = profile.kycStatus === 'verified';

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
      <div className="flex items-center space-x-4">
        <div className="w-14 h-14 rounded-2xl bg-slate-900 text-emerald-400 flex items-center justify-center font-black text-2xl shrink-0">
          {(profile.name || 'U').charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-black text-slate-900">{profile.name}</h1>
            {isVerified && (
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black px-2.5 py-0.5 rounded-full inline-flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3 text-primary" />
                <span>VERIFIED</span>
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{email}</p>
        </div>
      </div>
    </div>
  );
}
