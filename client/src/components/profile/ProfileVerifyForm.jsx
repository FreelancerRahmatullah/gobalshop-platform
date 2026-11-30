import React, { useState, useEffect } from "react";
import { UserCheck } from "lucide-react";
import CountrySelect from "./CountrySelect";
import DocumentPhotoCapture from "./DocumentPhotoCapture";
import WhatsAppVerifyInput from "./WhatsAppVerifyInput";
import TelegramVerifyInput from "./TelegramVerifyInput";

export default function ProfileVerifyForm({
  profile,
  setProfile,
  onSubmit,
  submitting,
}) {
  const locked = profile.isProfileLocked && profile.kycStatus !== "rejected";
  const docType = profile.documentType || "NID";
  const [isWaVerified, setIsWaVerified] = useState(locked);
  const [isTgVerified, setIsTgVerified] = useState(locked);

  // ইনফিনিট লুপ এড়াতে useEffect ব্যবহার করা হয়েছে
  useEffect(() => {
    if (profile.kycStatus === "rejected") {
      setIsWaVerified(false);
      setIsTgVerified(false);
    } else if (locked) {
      setIsWaVerified(true);
      setIsTgVerified(true);
    }
  }, [profile.kycStatus, locked]);

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!isWaVerified && !locked) {
      return alert(
        "⚠️ Please verify your WhatsApp number via Click-to-Chat before submitting!"
      );
    }

    if (!isTgVerified && !locked) {
      return alert(
        "⚠️ Warning: Please verify your Telegram username before submitting!"
      );
    }

    if (!profile.nidImage) {
      return alert(
        `⚠️ Please upload or capture the Front Side photo of your ${docType}!`
      );
    }

    if (docType !== "Passport" && !profile.nidBackImage) {
      return alert(
        `⚠️ Please upload or capture the Back Side photo of your ${docType}!`
      );
    }

    onSubmit(e);
  };
  return (
    <form onSubmit={handleFormSubmit} className="space-y-5">
      <div>
        <label className="text-[11px] font-bold text-slate-500 uppercase block mb-2">
          Select Verification Document Type
        </label>
        <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-2xl">
          {["NID", "Passport", "Driving Licence"].map((type) => (
            <button
              key={type}
              type="button"
              disabled={locked}
              onClick={() => setProfile({ ...profile, documentType: type })}
              className={`py-2.5 px-2 text-xs font-black rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed ${
                docType === type
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
            Full Legal Name (As per {docType})
          </label>
          <input
            type="text"
            required
            disabled={locked}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold disabled:opacity-70"
            value={profile.name || ""}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
            Email Address
          </label>
          <input
            type="email"
            required
            disabled={locked}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold disabled:opacity-70"
            value={profile.email || ""}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <WhatsAppVerifyInput
          phone={profile.phone || ""}
          setPhone={(val) => setProfile((prev) => ({ ...prev, phone: val }))}
          setWaCode={(code) =>
            setProfile((prev) => ({ ...prev, waReverseCode: code }))
          }
          isWaVerified={isWaVerified}
          setIsWaVerified={setIsWaVerified}
          locked={locked}
        />
        <TelegramVerifyInput
          telegram={profile.telegram || ""}
          setTelegram={(val) =>
            setProfile((prev) => ({ ...prev, telegram: val }))
          }
          setTgCode={(code) =>
            setProfile((prev) => ({ ...prev, tgReverseCode: code }))
          }
          isTgVerified={isTgVerified}
          setIsTgVerified={setIsTgVerified}
          locked={locked}
        />

        <div className="sm:col-span-2">
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
            Full Street Address
          </label>
          <input
            type="text"
            required
            disabled={locked}
            placeholder="House, Road, Area / City"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold disabled:opacity-70"
            value={profile.address || ""}
            onChange={(e) =>
              setProfile({ ...profile, address: e.target.value })
            }
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
            Zip / Postal Code
          </label>
          <input
            type="text"
            required
            disabled={locked}
            placeholder="e.g. 6320"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold disabled:opacity-70"
            value={profile.zipCode || ""}
            onChange={(e) =>
              setProfile({ ...profile, zipCode: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
            Country
          </label>
          <CountrySelect
            value={profile.country || ""}
            disabled={locked}
            onChange={(selected) =>
              setProfile({ ...profile, country: selected })
            }
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
            {docType} Number
          </label>
          <input
            type="text"
            required
            disabled={locked}
            placeholder={`Enter ${docType} No.`}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-mono font-bold disabled:opacity-70"
            value={profile.nidNumber || ""}
            onChange={(e) =>
              setProfile({ ...profile, nidNumber: e.target.value })
            }
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DocumentPhotoCapture
          label={`${docType} — Front Side (Required)`}
          image={profile.nidImage}
          locked={locked}
          onImageChange={(img) => setProfile({ ...profile, nidImage: img })}
        />

        <DocumentPhotoCapture
          label={
            docType === "Passport"
              ? "Passport Info Page (Optional)"
              : `${docType} — Back Side (Required)`
          }
          image={profile.nidBackImage}
          locked={locked}
          onImageChange={(img) => setProfile({ ...profile, nidBackImage: img })}
        />
      </div>

      {!locked && (
        <button
          type="submit"
          disabled={submitting}
          className="w-full btn-primary py-3.5 text-xs font-black uppercase tracking-wider shadow-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
        >
          <UserCheck className="w-4 h-4" />
          <span>
            {submitting
              ? "Submitting Verification..."
              : `Submit ${docType} & Lock Profile`}
          </span>
        </button>
      )}
    </form>
  );
}
