import React, { useState } from "react";
import {
  CheckCircle2,
  Send,
  ExternalLink,
  ShieldCheck,
  Clock,
  Copy,
  Check,
} from "lucide-react";

// এখানে @ ছাড়া আপনার আসল টেলিগ্রাম ইউজারনেম বসান
const ADMIN_TELEGRAM = "YOUR_TELEGRAM_USERNAME";

export default function TelegramVerifyInput({
  telegram = "",
  setTelegram,
  setTgCode,
  isTgVerified,
  setIsTgVerified,
  locked,
}) {
  const [generatedCode, setGeneratedCode] = useState("");
  const [hasClickedTg, setHasClickedTg] = useState(false);
  const [typedCode, setTypedCode] = useState("");
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGenerateCode = () => {
    const cleanUser = (telegram || "").trim().replace(/^@/, "");
    if (cleanUser.length < 5) {
      return alert(
        "⚠️ Please enter a valid Telegram username (e.g. @rahmatullah)",
      );
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setHasClickedTg(false);
    setTypedCode("");
    setStep(1);
  };

  const handleOpenTelegram = () => {
    setHasClickedTg(true);
    const cleanUser = "@" + (telegram || "").trim().replace(/^@/, "");
    // নিচে GlobalShop.com বানানটি আপনার সাইটের নাম অনুযায়ী চেক করে নেবেন
    const msg =
      "Hello GlobalShop.com Admin! Verify my Telegram (" +
      cleanUser +
      "). Code: " +
      generatedCode;

    // এখানে https://t.me এর পর স্ল্যাশ (/) যুক্ত করা হয়েছে
    const url =
      "https://t.me" + ADMIN_TELEGRAM + "?text=" + encodeURIComponent(msg);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleConfirmCode = () => {
    if (!hasClickedTg) {
      return alert('⚠️ Step 1 First: Click "Open Telegram & Send Code" first!');
    }
    if (typedCode.trim() !== generatedCode) {
      return alert(
        "❌ Code mismatch! Enter the exact 6-digit code you sent on Telegram.",
      );
    }
    setTgCode?.(generatedCode);
    setIsTgVerified(true);
    setStep(0);
    alert(
      "✅ Telegram Code Recorded! Now submit your profile for Admin approval.",
    );
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-bold text-slate-500 uppercase">
          Telegram Username
        </label>
        {locked ? (
          <span className="text-[10px] font-black text-emerald-600 flex items-center">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Verified
          </span>
        ) : isTgVerified ? (
          <span className="text-[10px] font-black text-sky-600 flex items-center">
            <Clock className="w-3.5 h-3.5 mr-1" /> Code Recorded
          </span>
        ) : null}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          required
          disabled={Boolean(locked)}
          placeholder="@username"
          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold text-slate-900 focus:outline-hidden focus:border-primary disabled:opacity-70"
          value={telegram}
          onChange={(e) => {
            setTelegram(e.target.value);
            if (isTgVerified) setIsTgVerified(false);
            setTgCode?.("");
            if (step !== 0) setStep(0);
          }}
        />
        {!locked && !isTgVerified && (
          <button
            type="button"
            onClick={handleGenerateCode}
            className="bg-[#0088cc] hover:bg-sky-600 text-white text-xs font-bold px-3.5 rounded-xl inline-flex items-center space-x-1.5 shrink-0 cursor-pointer transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{step === 1 ? "New Code" : "Verify Telegram"}</span>
          </button>
        )}
      </div>

      {step === 1 && !isTgVerified && !locked && (
        <div className="bg-sky-50/90 border border-sky-200 rounded-2xl p-4 space-y-3">
          <div className="text-[11px] font-bold text-sky-900 bg-white border border-sky-200 p-2.5 rounded-xl">
            ⚠️ <strong>Mandatory:</strong> Send this 6-digit code from{" "}
            <strong>{telegram}</strong> to our Support Telegram (
            <strong>@{ADMIN_TELEGRAM}</strong>).
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-800">
              Telegram Code:
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              title="Click to copy code"
              className="font-mono font-black text-base bg-white hover:bg-sky-50 px-3 py-1 rounded-lg border border-sky-400 text-sky-700 tracking-widest inline-flex items-center space-x-2 cursor-pointer transition-colors"
            >
              <span>{generatedCode}</span>
              {copied ? (
                <Check className="w-4 h-4 text-sky-600" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-400" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={handleOpenTelegram}
            className="w-full bg-[#0088cc] hover:bg-sky-600 text-white text-xs font-bold py-2.5 px-3 rounded-xl inline-flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Step 1: Open Telegram & Send Code</span>
          </button>

          <div className="flex gap-2 pt-1">
            <input
              type="text"
              maxLength={6}
              disabled={!hasClickedTg}
              placeholder={
                hasClickedTg
                  ? "Type 6-digit code sent"
                  : "Click Step 1 above first"
              }
              className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs font-mono font-bold text-center disabled:bg-slate-100"
              value={typedCode}
              onChange={(e) => setTypedCode(e.target.value.replace(/\D/g, ""))}
            />
            <button
              type="button"
              onClick={handleConfirmCode}
              disabled={!hasClickedTg}
              className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white text-xs font-bold px-4 rounded-xl inline-flex items-center space-x-1 cursor-pointer shrink-0"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>Step 2: Confirm</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
