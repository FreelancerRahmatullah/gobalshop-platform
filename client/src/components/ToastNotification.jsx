import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function ToastNotification({ toast, onClose }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className="fixed top-20 inset-x-0 z-50 pointer-events-none px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex justify-end">
        <div
          className={`pointer-events-auto max-w-sm w-full rounded-2xl p-4 shadow-2xl border flex items-start space-x-3 backdrop-blur-md transition-all ${
            isError
              ? 'bg-red-950/95 border-red-700 text-white'
              : 'bg-slate-900/95 border-emerald-500/40 text-white'
          }`}
        >
          {isError ? (
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          )}

          <div className="flex-grow min-w-0">
            <h4
              className={`text-[11px] font-black tracking-wider uppercase ${
                isError ? 'text-red-400' : 'text-emerald-400'
              }`}
            >
              {isError ? 'Action Failed' : 'Success'}
            </h4>
            <p className="text-xs text-slate-200 mt-0.5 leading-relaxed break-words">
              {toast.message}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white cursor-pointer p-0.5 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
