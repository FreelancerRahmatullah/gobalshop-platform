import React, { useState, useEffect } from "react";
import {
  CheckCircle2,
  MessageSquare,
  ExternalLink,
  ShieldCheck,
  Clock,
  Copy,
  Check,
} from "lucide-react";

export default function WhatsAppVerifyInput({
  phone = "",
  setPhone,
  setWaCode,
  isWaVerified,
  setIsWaVerified,
  locked,
  kycStatus, // প্যারেন্ট কম্পোনেন্ট থেকে স্ট্যাটাস পাঠালে অটো রিসেট হবে
}) {
  const [generatedCode, setGeneratedCode] = useState("");
  const [hasClickedWhatsApp, setHasClickedWhatsApp] = useState(false);
  const [typedCode, setTypedCode] = useState("");
  const [step, setStep] = useState(0);

  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // অ্যাডমিন Reject করলে বা স্ট্যাটাস বদলালে WhatsApp ভেরিফিকেশন রিসেট হবে
  useEffect(() => {
    if (kycStatus === "rejected") {
      setIsWaVerified?.(false);
      setStep(0);
    } else if (locked) {
      setIsWaVerified?.(true);
    }
  }, [kycStatus, locked, setIsWaVerified]);

  const handleGenerateCode = () => {
    const cleanPhone = (phone || "").replace(/[^\d+]/g, "");
    if (cleanPhone.length < 10) {
      return alert(
        "⚠️ Please enter a valid WhatsApp number with country code (e.g. +88017XXXXXXXX)",
      );
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setHasClickedWhatsApp(false);
    setTypedCode("");
    setStep(1);
  };

  // সঠিক wa.me লিংকে মেসেজসহ রিডাইরেক্ট করার ফাংশন
  const handleOpenWhatsApp = () => {
    setHasClickedWhatsApp(true);
    const adminNumber = "8801774060159";
    const msg =
      `Hello GlobalShop.com Admin! Please verify my account.\n` +
      `Registered Number: ${phone}\n` +
      `Verification Code: *${generatedCode}*`;

    // এখানে wa.me/ এর পর স্ল্যাশ (/) যুক্ত করা হয়েছে
    const url = `https://wa.me{adminNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleConfirmCode = () => {
    if (!hasClickedWhatsApp) {
      return alert(
        '⚠️ Step 1 First: Click "Open WhatsApp & Send Code" to send the code!',
      );
    }
    if (typedCode.trim() !== generatedCode) {
      return alert(
        "❌ Code mismatch! Enter the exact 6-digit code you sent on WhatsApp.",
      );
    }
    setWaCode?.(generatedCode);
    setIsWaVerified?.(true);
    setStep(0);
    alert("✅ WhatsApp Code Recorded! Submit your profile for Admin approval.");
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-bold text-slate-500 uppercase">
          Mobile / WhatsApp Number
        </label>
        {locked ? (
          <span className="text-[10px] font-black text-emerald-600 flex items-center">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Verified
          </span>
        ) : isWaVerified ? (
          <span className="text-[10px] font-black text-blue-600 flex items-center">
            <Clock className="w-3.5 h-3.5 mr-1" /> Code Recorded
          </span>
        ) : null}
      </div>

      <div className="flex gap-2">
        <input
          type="tel"
          required
          disabled={Boolean(locked)}
          placeholder="+880 17XXXXXXXX"
          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold text-slate-900 focus:outline-none focus:border-primary disabled:opacity-70"
          value={phone}
          onChange={(e) => {
            setPhone?.(e.target.value);
            if (isWaVerified) setIsWaVerified?.(false);
            setWaCode?.("");
            if (step !== 0) setStep(0);
          }}
        />

        {!locked && !isWaVerified && (
          <button
            type="button"
            onClick={handleGenerateCode}
            className="bg-[#25D366] hover:bg-emerald-600 text-white text-xs font-bold px-3.5 rounded-xl inline-flex items-center space-x-1.5 shrink-0 cursor-pointer transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{step === 1 ? "New Code" : "Verify WhatsApp"}</span>
          </button>
        )}
      </div>

      {step === 1 && !isWaVerified && !locked && (
        <div className="bg-amber-50/90 border border-amber-300 rounded-2xl p-4 space-y-3">
          <div className="text-[11px] font-bold text-red-700 bg-red-50 border border-red-200 p-2.5 rounded-xl">
            ⚠️ <strong>Mandatory Warning:</strong> You MUST send this 6-digit
            code from your registered number (<strong>{phone}</strong>) to our
            Customer Support WhatsApp (<strong>+8801774060159</strong>).
            Otherwise, Admin will reject your verification!
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-800">
              Your Verification Code:
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              title="Click to copy code"
              className="font-mono font-black text-base bg-white hover:bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-400 text-emerald-700 tracking-widest inline-flex items-center space-x-2 cursor-pointer transition-colors"
            >
              <span>{generatedCode}</span>
              {copied ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-400" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={handleOpenWhatsApp}
            className="w-full bg-[#25D366] hover:bg-emerald-600 text-white text-xs font-bold py-2.5 px-3 rounded-xl inline-flex items-center justify-center space-x-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Step 1: Send Code to Support WhatsApp</span>
          </button>

          <div className="flex gap-2 pt-1">
            <input
              type="text"
              maxLength="6"
              disabled={!hasClickedWhatsApp}
              placeholder={
                hasClickedWhatsApp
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
              disabled={!hasClickedWhatsApp}
              className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white text-xs font-bold px-4 rounded-xl inline-flex items-center space-x-1 cursor-pointer shrink-0"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Step 2: Confirm</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
