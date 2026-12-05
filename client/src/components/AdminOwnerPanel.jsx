import React, { useState, useEffect, useContext } from "react";
import { Trash2, Database } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import OwnerProductReviewsCard from "./owner/OwnerProductReviewsCard";
import OwnerSupportRatingsCard from "./owner/OwnerSupportRatingsCard";
import OwnerManageAdminsCard from "./owner/OwnerManageAdminsCard";
import ConfirmModal from "./ConfirmModal";

export default function AdminOwnerPanel() {
  const { user, showToast } = useContext(AppContext);
  const [users, setUsers] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [productReviews, setProductReviews] = useState([]);
  const [cleaningDb, setCleaningDb] = useState(false);
  const [confirmConfig, setConfirmConfig] = useState(null);

  const loadData = async () => {
    try {
      const [usersRes, ratingsRes, productsRes] = await Promise.all([
        API.get("/users/all-kyc"),
        API.get("/chat/support-ratings"),
        API.get("/products"),
      ]);

      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
      setRatings(Array.isArray(ratingsRes.data) ? ratingsRes.data : []);

      const allProducts = Array.isArray(productsRes.data) ? productsRes.data : [];
      const flattened = allProducts
        .flatMap((p) => (p.reviews || []).map((r) => ({ ...r, productId: p._id, productTitle: p.title })))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      setProductReviews(flattened);
    } catch (error) {
      console.error("Owner panel load error:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCleanDatabase = () => {
    setConfirmConfig({
      title: "Clean MongoDB Junk Data?",
      message: "Permanently remove cancelled/unpaid orders, closed chats & rejected KYC images?",
      confirmText: "Yes, Clean Database",
      onConfirm: async () => {
        setConfirmConfig(null);
        setCleaningDb(true);
        try {
          const { data } = await API.delete("/payments/cleanup-junk");
          showToast?.(data.message, "success");
          loadData();
        } catch (err) {
          showToast?.(err.response?.data?.message || "Cleanup failed.", "error");
        } finally {
          setCleaningDb(false);
        }
      },
    });
  };

  const handleDeleteReview = (productId, reviewId) => {
    setConfirmConfig({
      title: "Delete Customer Review?",
      message: "Are you sure you want to permanently remove this product review?",
      confirmText: "Delete Review",
      onConfirm: async () => {
        setConfirmConfig(null);
        try {
          await API.delete(`/products/${productId}/reviews/${reviewId}`);
          showToast?.("Review deleted successfully.", "success");
          loadData();
        } catch (err) {
          showToast?.(err.response?.data?.message || "Delete failed.", "error");
        }
      },
    });
  };

  const handleDeleteRating = (ratingId) => {
    setConfirmConfig({
      title: "Delete Support Rating?",
      message: "Are you sure you want to remove this support rating?",
      confirmText: "Delete Rating",
      onConfirm: async () => {
        setConfirmConfig(null);
        try {
          await API.delete(`/chat/support-ratings/${ratingId}`);
          showToast?.("Support rating deleted.", "success");
          loadData();
        } catch (err) {
          showToast?.(err.response?.data?.message || "Delete failed.", "error");
        }
      },
    });
  };

  const handleToggleAdmin = (targetUser) => {
    setConfirmConfig({
      title: "Update Admin Role?",
      message: `Change admin status for ${targetUser.name} (${targetUser.email})?`,
      confirmText: targetUser.isAdmin ? "Remove Admin" : "Make Admin",
      onConfirm: async () => {
        setConfirmConfig(null);
        try {
          const { data } = await API.put(`/users/toggle-admin/${targetUser._id}`);
          showToast?.(data.message, "success");
          loadData();
        } catch (err) {
          showToast?.(err.response?.data?.message || "Action failed.", "error");
        }
      },
    });
  };

  const handleToggleKycPerm = async (targetUser) => {
    try {
      const { data } = await API.put(`/users/toggle-kyc-permission/${targetUser._id}`);
      showToast?.(data.message, "success");
      loadData();
    } catch (err) {
      showToast?.(err.response?.data?.message || "Permission update failed.", "error");
    }
  };

  return (
    <div className="space-y-6">
      {user?.isOwner && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-primary flex items-center justify-center shrink-0">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900">MongoDB Storage Optimizer</h3>
              <p className="text-xs text-slate-500">Auto-TTL active. Click to purge cancelled orders & closed chats.</p>
            </div>
          </div>

          <button
            type="button"
            disabled={cleaningDb}
            onClick={handleCleanDatabase}
            className="bg-slate-900 hover:bg-red-600 text-white text-xs font-black px-4 py-2.5 rounded-xl inline-flex items-center justify-center space-x-1.5 cursor-pointer transition-colors shrink-0 disabled:opacity-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{cleaningDb ? "Cleaning..." : "Clean Junk Data"}</span>
          </button>
        </div>
      )}

      <OwnerProductReviewsCard productReviews={productReviews} onDeleteReview={handleDeleteReview} />
      <OwnerSupportRatingsCard ratings={ratings} onDeleteRating={handleDeleteRating} />

      {user?.isOwner && (
        <OwnerManageAdminsCard
          users={users}
          onToggleAdmin={handleToggleAdmin}
          onToggleKycPerm={handleToggleKycPerm}
        />
      )}

      <ConfirmModal
        isOpen={Boolean(confirmConfig)}
        title={confirmConfig?.title}
        message={confirmConfig?.message}
        confirmText={confirmConfig?.confirmText}
        onConfirm={confirmConfig?.onConfirm}
        onCancel={() => setConfirmConfig(null)}
      />
    </div>
  );
}
