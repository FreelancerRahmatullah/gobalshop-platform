import React, { useState, useEffect, useContext } from "react";
import { AppContext } from "../context/AppContext";
import AdminProducts from "../components/AdminProducts";
import AdminBanners from "../components/AdminBanners";
import AdminReviews from "../components/AdminReviews";
import API from "../utils/api";
import AdminKycList from "../components/AdminKycList";
import AdminHelplineChat from "../components/AdminHelplineChat";
import AdminOwnerPanel from "../components/AdminOwnerPanel";
import AdminAnalyticsPanel from "../components/AdminAnalyticsPanel";
import AdminTabNav from "../components/AdminTabNav";
import AdminCoupons from "../components/AdminCoupons";
import AdminOrdersList from "../components/AdminOrdersList";

export default function AdminDashboard() {
  const { user, showToast } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [syncing, setSyncing] = useState(false);
  const [activeTab, setActiveTab] = useState(() => {
    return sessionStorage.getItem("adminActiveTab") || "orders";
  });

  // সব কাস্টমারের অর্ডার লোড করা হচ্ছে
  const loadAllOrders = async (isManualSync = false) => {
    if (isManualSync) setSyncing(true);
    try {
      const { data } = await API.get("/payments/orders");
      setOrders(Array.isArray(data) ? data : []);
      if (isManualSync) {
        showToast?.("Live dashboard data synced!", "success");
      }
    } catch (error) {
      console.error("Failed to load orders:", error);
    } finally {
      if (isManualSync) setSyncing(false);
    }
  };

  // সাইডবার ট্যাব পরিবর্তন ও সেশনে সংরক্ষণ
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    sessionStorage.setItem("adminActiveTab", tabName);
  };

  useEffect(() => {
    if (user?.isAdmin) loadAllOrders();
  }, [user]);

  if (!user?.isAdmin) {
    return (
      <div className="text-center py-20 text-red-500 font-bold">
        Access Denied. Admin Only.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* টপ হেডার বার (বাম পাশে টাইটেল, ডান পাশে লাইভ সিঙ্ক ও স্ট্যাটাস কার্ড) */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Enterprise Control Hub
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
              Admin Command Center
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Monitor live revenue, manage orders, verify customer identities,
              and control platform assets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={syncing}
              onClick={() => loadAllOrders(true)}
              className="bg-slate-900 hover:bg-primary text-white text-xs font-black px-4 py-2.5 rounded-xl cursor-pointer transition-colors disabled:opacity-50"
            >
              {syncing ? "↻ Syncing..." : "↻ Sync Live Data"}
            </button>

            <div className="text-left sm:text-right bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200/70">
              <span className="text-[10px] font-black text-emerald-600 flex items-center sm:justify-end">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-1.5" />
                System Operational
              </span>
              <span className="text-xs font-black text-slate-900 block mt-0.5">
                {user.name}
              </span>
              <span className="text-[10px] font-bold text-slate-500 block">
                {user.isOwner ? "👑 Master Site Owner" : "🛡️ Authorized Admin"}
              </span>
            </div>
          </div>
        </div>

        {/* বাম পাশে ফিক্সড সাইডবার + ডান পাশে নির্বাচিত ট্যাবের ওয়ার্কস্পেস */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-3 lg:sticky lg:top-20">
            <AdminTabNav
              activeTab={activeTab}
              handleTabChange={handleTabChange}
              orders={orders}
            />
          </div>

          <div className="lg:col-span-9 min-w-0">
            {activeTab === "analytics" ? (
              <AdminAnalyticsPanel orders={orders} />
            ) : activeTab === "products" ? (
              <AdminProducts />
            ) : activeTab === "backgrounds" ? (
              <AdminBanners />
            ) : activeTab === "reviews" ? (
              <AdminReviews />
            ) : activeTab === "kyc" ? (
              <AdminKycList />
            ) : activeTab === "helpline" ? (
              <AdminHelplineChat />
            ) : activeTab === "owner" ? (
              <AdminOwnerPanel />
            ) : activeTab === "coupons" ? (
              <AdminCoupons />
            ) : (
              <AdminOrdersList
                orders={orders}
                setOrders={setOrders}
                fetchOrders={loadAllOrders}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
