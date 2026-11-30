import React, { useState, useEffect } from "react";
import { UserCheck, CheckCircle, XCircle, ZoomIn, X } from "lucide-react";
import API from "../utils/api";

export default function AdminKycList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewImg, setPreviewImg] = useState(null); // ফুল-স্ক্রিন ছবি দেখার স্টেট

  const loadUsers = async () => {
    try {
      const { data } = await API.get("/users/all-kyc");
      setUsers(data);
    } catch (error) {
      console.error("Failed to load KYC users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleKycAction = async (userId, action) => {
    const msg =
      action === "verified"
        ? "Approve and permanently verify this customer?"
        : "Reject this submission so the user can re-upload?";
    if (!window.confirm(msg)) return;

    try {
      await API.put(`/users/kyc-action/${userId}`, { action });
      alert(`✅ Customer status updated to: ${action.toUpperCase()}`);
      loadUsers();
    } catch (error) {
      alert("❌ Action failed.");
    }
  };

  const submittedUsers = users.filter(
    (u) => u.nidNumber || (u.kycStatus && u.kycStatus !== "unverified"),
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden relative">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800 flex items-center">
          <UserCheck className="w-5 h-5 text-primary mr-2" /> Customer ID
          Verification ({submittedUsers.length})
        </h2>
        <button
          onClick={loadUsers}
          className="text-xs font-bold text-primary hover:underline cursor-pointer"
        >
          Refresh List
        </button>
      </div>

      {loading ? (
        <div className="p-10 text-center text-sm text-slate-400">
          Loading verification requests...
        </div>
      ) : submittedUsers.length === 0 ? (
        <div className="p-12 text-center text-sm text-slate-400">
          No customers have submitted verification documents yet.
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {submittedUsers.map((u) => (
            <div
              key={u._id}
              className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-slate-50/60"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Front এবং Back ছবি (পাশাপাশি থাকবে) */}
                <div className="flex gap-2.5 shrink-0">
                  {u.nidImage && (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImg({
                          src: u.nidImage,
                          title: `${u.name} — ${u.documentType || "NID"} (Front Side)`,
                        })
                      }
                      className="relative group cursor-pointer rounded-xl overflow-hidden border border-slate-200 focus:outline-none"
                    >
                      <img
                        src={u.nidImage}
                        alt="Front"
                        className="w-28 h-20 object-cover"
                      />
                      <span className="text-[9px] font-bold bg-slate-900/90 text-white px-1.5 py-0.5 rounded absolute bottom-1 left-1">
                        Front
                      </span>
                      <span className="absolute inset-0 bg-slate-900/50 text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <ZoomIn className="w-4 h-4 mr-1" /> View
                      </span>
                    </button>
                  )}

                  {u.nidBackImage && (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImg({
                          src: u.nidBackImage,
                          title: `${u.name} — ${u.documentType || "NID"} (Back Side)`,
                        })
                      }
                      className="relative group cursor-pointer rounded-xl overflow-hidden border border-slate-200 focus:outline-none"
                    >
                      <img
                        src={u.nidBackImage}
                        alt="Back"
                        className="w-28 h-20 object-cover"
                      />
                      <span className="text-[9px] font-bold bg-slate-900/90 text-white px-1.5 py-0.5 rounded absolute bottom-1 left-1">
                        Back
                      </span>
                      <span className="absolute inset-0 bg-slate-900/50 text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <ZoomIn className="w-4 h-4 mr-1" /> View
                      </span>
                    </button>
                  )}
                </div>

                {/* কাস্টমারের বিস্তারিত তথ্য */}
                <div className="space-y-1.5">
                  {/* ১. নাম, ডকুমেন্ট টাইপ, স্ট্যাটাস ব্যাজ এবং সাবমিট করার সময় */}
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">
                      {u.name}
                    </h4>
                    <span className="text-[10px] font-black uppercase bg-slate-800 text-white px-2 py-0.5 rounded">
                      {u.documentType || "NID"}
                    </span>
                    <span
                      className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                        u.kycStatus === "verified"
                          ? "bg-emerald-100 text-emerald-700"
                          : u.kycStatus === "pending"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {u.kycStatus}
                    </span>
                    {u.updatedAt && (
                      <span className="text-[11px] font-semibold text-slate-400">
                        • Submitted:{" "}
                        {new Date(u.updatedAt).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    )}
                  </div>

                  {/* ২. ইমেইল, WhatsApp নম্বর ও WA Reverse Code */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                    <span>
                      Email:{" "}
                      <strong className="text-slate-900">{u.email}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      WhatsApp:{" "}
                      <strong className="text-slate-900">
                        {u.phone || "N/A"}
                      </strong>
                    </span>
                    {u.waReverseCode && (
                      <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 font-mono font-black text-[11px] px-2 py-0.5 rounded">
                        WA Code: {u.waReverseCode}
                      </span>
                    )}

                    {u.telegram && (
                      <>
                        <span>•</span>
                        <span>
                          Telegram:{" "}
                          <strong className="text-slate-900">
                            {u.telegram}
                          </strong>
                        </span>
                      </>
                    )}
                    {u.tgReverseCode && (
                      <span className="bg-sky-100 text-sky-900 border border-sky-300 font-mono font-black text-[11px] px-2 py-0.5 rounded">
                        TG Code: {u.tgReverseCode}
                      </span>
                    )}
                  </div>

                  {/* ৩. দেশ, সম্পূর্ণ ঠিকানা ও জিপ কোড */}
                  <p className="text-xs text-slate-600">
                    Country:{" "}
                    <strong className="text-slate-900">
                      {u.country || "N/A"}
                    </strong>{" "}
                    • Address:{" "}
                    <strong className="text-slate-900">
                      {u.address || "N/A"}
                    </strong>{" "}
                    • Zip:{" "}
                    <strong className="text-slate-900">
                      {u.zipCode || "N/A"}
                    </strong>
                  </p>

                  {/* ৪. ডকুমেন্ট নম্বর */}
                  <p className="text-xs font-mono font-bold text-slate-800 bg-slate-100 inline-block px-2.5 py-1 rounded">
                    {u.documentType || "ID"} No: {u.nidNumber || "N/A"}
                  </p>
                </div>
              </div>

              {/* Approve ও Reject বাটন */}
              <div className="flex items-center space-x-2.5 shrink-0">
                {u.kycStatus !== "verified" && (
                  <button
                    type="button"
                    onClick={() => handleKycAction(u._id, "verified")}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Approve & Verify</span>
                  </button>
                )}

                {u.kycStatus !== "rejected" && (
                  <button
                    type="button"
                    onClick={() => handleKycAction(u._id, "rejected")}
                    className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ফুল-স্ক্রিন ছবি দেখার Modal */}
      {previewImg && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewImg(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">
                {previewImg.title}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewImg(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-slate-50 flex justify-center">
              <img
                src={previewImg.src}
                alt={previewImg.title}
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
