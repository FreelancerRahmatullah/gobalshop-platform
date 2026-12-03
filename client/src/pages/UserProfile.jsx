import React, { useState, useEffect, useContext } from "react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileVerifyForm from "../components/profile/ProfileVerifyForm";
import useSeo from "../utils/useSeo";

export default function UserProfile() {
  // পেজের SEO টাইটেল ও মেটা তথ্য সেট করা হচ্ছে
  useSeo({
    title: "My Account & KYC Verification",
    description: "Manage your profile and verify your identity securely on GobalShop.com.",
    canonicalPath: "/profile",
  });

  // গ্লোবাল কন্টেক্সট থেকে ইউজার ও টোস্ট নোটিফিকেশন ফাংশন নেওয়া হচ্ছে
  const { user, setUser, showToast } = useContext(AppContext);

  // কাস্টমার প্রোফাইল ও KYC ডকুমেন্টের প্রাথমিক স্টেট
  const [profile, setProfile] = useState({
    documentType: "NID",
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    telegram: "",
    address: "",
    zipCode: "",
    country: "Bangladesh",
    nidNumber: "",
    nidImage: "",
    nidBackImage: "",
    isProfileLocked: false,
    kycStatus: "unverified",
    kycRejectionReason: "", // অ্যাডমিন রিজেক্ট করলে তার কারণ এখানে থাকবে
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // ব্যাকএন্ড থেকে লগইন করা ইউজারের সর্বশেষ প্রোফাইল ও KYC স্ট্যাটাস লোড করা হচ্ছে
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get("/users/profile");
        setProfile({
          documentType: data.documentType || "NID",
          name: data.name || "",
          email: data.email || user?.email || "",
          phone: data.phone || "",
          telegram: data.telegram || "",
          address: data.address || "",
          zipCode: data.zipCode || "",
          country: data.country || "Bangladesh",
          nidNumber: data.nidNumber || "",
          nidImage: data.nidImage || "",
          nidBackImage: data.nidBackImage || "",
          isProfileLocked: data.isProfileLocked || false,
          kycStatus: data.kycStatus || "unverified",
          kycRejectionReason: data.kycRejectionReason || "",
        });
      } catch (error) {
        console.error("Profile fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [user]);

  // কাস্টমার KYC ডকুমেন্ট সাবমিট করার হ্যান্ডলার ফাংশন
  const handleVerifySubmit = async (e) => {
    e.preventDefault();

    // যদি প্রোফাইল ইতিমধ্যে লক থাকে এবং রিজেক্টেড না হয়, তবে সাবমিট বন্ধ থাকবে
    if (profile.isProfileLocked && profile.kycStatus !== "rejected") return;

    // সামনের ডকুমেন্ট ছবি আপলোড করা হয়েছে কি না তা যাচাই করা হচ্ছে
    if (!profile.nidImage) {
      return showToast?.("Please upload or capture the front photo of your ID document.", "error");
    }

    if (
      !window.confirm(
        "⚠️ WARNING: Once submitted, your profile will be locked for Admin verification. Proceed?"
      )
    ) {
      return;
    }

    setSubmitting(true);
    try {
      // ব্যাকএন্ড API-তে প্রোফাইল ও ডকুমেন্ট পাঠানো হচ্ছে
      const { data } = await API.put("/users/verify-profile", profile);

      setProfile((prev) => ({
        ...prev,
        ...data,
        nidBackImage: data.nidBackImage || prev.nidBackImage,
        isProfileLocked: true,
        kycStatus: "pending",
        kycRejectionReason: "",
      }));

      // বর্তমান ব্রাউজার ট্যাবের sessionStorage ও Context আপডেট করা হচ্ছে
      const storedUser = JSON.parse(sessionStorage.getItem("userInfo") || "{}");
      const updatedUser = {
        ...storedUser,
        name: data.name,
        isProfileLocked: true,
      };
      sessionStorage.setItem("userInfo", JSON.stringify(updatedUser));
      if (setUser) setUser(updatedUser);

      showToast?.("Documents submitted! Your profile is now under Admin review.", "success");
    } catch (error) {
      showToast?.(error.response?.data?.message || "Verification submission failed.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  // লগইন না থাকলে লগইন বার্তা দেখাবে
  if (!user) {
    return (
      <div className="text-center py-20 font-bold text-slate-600">
        Please login to view your profile.
      </div>
    );
  }

  // Site Owner অথবা যেকোনো Admin হলে কাস্টমার KYC ফর্ম না দেখিয়ে অফিসিয়াল রোল কার্ড দেখাবে
  if (user?.isOwner || user?.isAdmin) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-3xl border border-slate-100 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center font-black text-2xl">
                {user.isOwner ? "👑" : "🛡️"}
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-900">{user.name}</h1>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
            </div>

            <span
              className={`text-xs font-black px-3.5 py-1.5 rounded-full border ${
                user.isOwner
                  ? "bg-amber-100 text-amber-800 border-amber-300"
                  : "bg-emerald-100 text-emerald-800 border-emerald-300"
              }`}
            >
              {user.isOwner
                ? "👑 SITE OWNER (MASTER ACCESS)"
                : "🛡️ ADMIN (FULL MANAGEMENT ACCESS)"}
            </span>
          </div>

          <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 text-xs text-emerald-900 leading-relaxed">
            {user.isOwner ? (
              <span>
                <strong>Master Owner Account:</strong> You have complete control over the platform, including appointing or removing Admins, verifying customers, and monitoring support ratings.
              </span>
            ) : (
              <span>
                <strong>Official Admin Account:</strong> Appointed by the Site Owner. You have full access to manage Orders, Products, Promo Coupons, Reviews, Customer KYC Verification, and Live Helpline.
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ডাটা লোড হওয়ার সময় লোডিং স্টেট দেখাবে
  if (loading) {
    return (
      <div className="text-center py-20 text-sm text-slate-400">
        Loading profile details...
      </div>
    );
  }

  // সাধারণ কাস্টমারের জন্য প্রোফাইল হেডার ও KYC ভেরিফিকেশন ফর্ম/স্ট্যাটাস কার্ড রেন্ডার করা হচ্ছে
  const isLocked = profile.isProfileLocked && profile.kycStatus !== "rejected";

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-10 shadow-xs space-y-6">
        <ProfileHeader profile={profile} email={user.email} />
        <ProfileVerifyForm
          profile={profile}
          setProfile={setProfile}
          handleFormSubmit={handleVerifySubmit}
          saving={submitting}
          locked={isLocked}
        />
      </div>
    </div>
  );
}
