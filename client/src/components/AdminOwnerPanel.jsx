import React, { useState, useEffect, useContext } from "react";
import { Crown, Shield, UserMinus, UserPlus, Search } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import OwnerProductReviewsCard from "./owner/OwnerProductReviewsCard";
import OwnerSupportRatingsCard from "./owner/OwnerSupportRatingsCard";


export default function AdminOwnerPanel() {
  const { user, showToast } = useContext(AppContext);
  const [users, setUsers] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [productReviews, setProductReviews] = useState([]);
  const [searchEmail, setSearchEmail] = useState("");

  // ইউজার, হেল্পলাইন রেটিং এবং প্রোডাক্ট রিভিউ একসাথে লোড করা হচ্ছে
  const loadData = async () => {
    try {
      const [usersRes, ratingsRes, productsRes] = await Promise.all([
        API.get("/users/all-kyc"),
        API.get("/chat/support-ratings"),
        API.get("/products"),
      ]);

      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
      setRatings(Array.isArray(ratingsRes.data) ? ratingsRes.data : []);

      // সব প্রোডাক্ট ও সার্ভিসের রিভিউগুলো একত্র করে productId সহ সাজানো হচ্ছে
      const allProducts = Array.isArray(productsRes.data) ? productsRes.data : [];
      const flattenedReviews = allProducts
        .flatMap((prod) =>
          (prod.reviews || []).map((rev) => ({
            ...rev,
            productId: prod._id,
            productTitle: prod.title,
          }))
        )
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      setProductReviews(flattenedReviews);
    } catch (error) {
      console.error("Owner panel load error:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // প্রোডাক্ট বা সার্ভিস রিভিউ ডিলিট করার ফাংশন
  const handleDeleteProductReview = async (productId, reviewId) => {
    if (!window.confirm("Are you sure you want to permanently delete this review?")) return;
    try {
      await API.delete(`/products/${productId}/reviews/${reviewId}`);
      showToast?.("Product review deleted successfully.", "success");
      loadData();
    } catch (error) {
      showToast?.(error.response?.data?.message || "Failed to delete review.", "error");
    }
  };

  // হেল্পলাইন সাপোর্ট রেটিং ডিলিট করার ফাংশন
  const handleDeleteSupportRating = async (ratingId) => {
    if (!window.confirm("Are you sure you want to delete this support rating?")) return;
    try {
      await API.delete(`/chat/support-ratings/${ratingId}`);
      showToast?.("Support rating deleted successfully.", "success");
      loadData();
    } catch (error) {
      showToast?.(error.response?.data?.message || "Failed to delete rating.", "error");
    }
  };

  // সাব-অ্যাডমিন নিয়োগ বা বাতিল করার ফাংশন
  const handleToggleAdmin = async (targetUser) => {
    const actionText = targetUser.isAdmin ? "REMOVE Admin access from" : "MAKE ADMIN";
    if (!window.confirm(`👑 Owner Action: Are you sure you want to ${actionText} ${targetUser.name}?`)) return;

    try {
      const { data } = await API.put(`/users/toggle-admin/${targetUser._id}`);
      showToast?.(data.message, "success");
      loadData();
    } catch (error) {
      showToast?.(error.response?.data?.message || "Action failed.", "error");
    }
  };

  // অ্যাডমিনের KYC যাচাই করার অনুমতি টগল
  const handleToggleKycPerm = async (targetUser) => {
    try {
      const { data } = await API.put(`/users/toggle-kyc-permission/${targetUser._id}`);
      showToast?.(data.message, "success");
      loadData();
    } catch (error) {
      showToast?.(error.response?.data?.message || "Failed to update permission.", "error");
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(searchEmail.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchEmail.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* ১. প্রোডাক্ট ও সার্ভিসে কাস্টমারদের দেওয়া রেটিং ও রিভিউ (ডিলিট বাটনসহ) */}
      <OwnerProductReviewsCard
        productReviews={productReviews}
        onDeleteReview={handleDeleteProductReview}
      />

      {/* ২. লাইভ হেল্পলাইন সাপোর্ট রেটিং (ডিলিট বাটনসহ) */}
      <OwnerSupportRatingsCard
        ratings={ratings}
        onDeleteRating={handleDeleteSupportRating}
      />

      {/* ৩. শুধুমাত্র Site Owner নতুন Admin বানাতে বা KYC পারমিশন দিতে পারবেন */}
      {user?.isOwner && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-black text-slate-900 flex items-center">
                <Crown className="w-5 h-5 text-amber-500 mr-2" /> Owner Control: Manage Admins
              </h2>
              <p className="text-xs text-slate-500">
                Promote trusted team members to Admin or manage their KYC permissions anytime.
              </p>
            </div>

            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search user by name or email..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-hidden focus:border-primary"
                value={searchEmail}
                onChange={(e) => setSearchEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredUsers.map((u) => (
              <div key={u._id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{u.name}</span>
                    {u.isOwner ? (
                      <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-full">👑 SITE OWNER</span>
                    ) : u.isAdmin ? (
                      <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black px-2 py-0.5 rounded-full">🛡️ ADMIN</span>
                    ) : (
                      <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full">Customer</span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">{u.email}</span>
                </div>

                {!u.isOwner && (
                  <div className="flex flex-wrap items-center gap-2">
                    {u.isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleToggleKycPerm(u)}
                        className={`text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer border transition-colors ${
                          u.canVerifyKyc ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-slate-50 text-slate-600 border-slate-200"
                        }`}
                      >
                        <Shield className="w-3.5 h-3.5" />
                        <span>{u.canVerifyKyc ? "KYC Allowed" : "Allow KYC"}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleToggleAdmin(u)}
                      className={`text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer transition-colors ${
                        u.isAdmin ? "bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200" : "bg-slate-900 hover:bg-primary text-white"
                      }`}
                    >
                      {u.isAdmin ? <UserMinus className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />}
                      <span>{u.isAdmin ? "Remove Admin" : "Make Admin"}</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
