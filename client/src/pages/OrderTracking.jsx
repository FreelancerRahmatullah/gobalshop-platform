import React, { useState, useEffect, useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import { Package, ChevronLeft, ChevronRight } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import OrderCard from "../components/orders/OrderCard";
import useSeo from "../utils/useSeo";

const ORDERS_PER_PAGE = 5;

export default function OrderTracking() {
  // পেজের SEO টাইটেল ও বিবরণ সেট করা হচ্ছে
  useSeo({
    title: "My Orders & Live Delivery Tracker",
    description:
      "Track your software projects, download PDF invoices, and manage your digital purchases.",
    canonicalPath: "/orders",
  });

  const { user, clearCart, showToast } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // কাস্টমারের নিজের সব অর্ডার ডাটাবেস থেকে নিয়ে আসা হচ্ছে
  const fetchMyOrders = async () => {
    try {
      const { data } = await API.get("/payments/my-orders");
      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load orders:", error);
    } finally {
      setLoading(false);
    }
  };

  // পেমেন্ট সাকসেস রিডাইরেক্ট চেক ও অর্ডার লোড
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("payment") === "success") {
      clearCart?.();
      showToast?.(
        "Payment successful! Your order has been confirmed.",
        "success"
      );
      window.history.replaceState({}, document.title, "/orders");
    }

    if (user && !user.isAdmin && !user.isOwner) {
      fetchMyOrders();
    }
  }, [user]);

  // কাস্টমার Cancel বাটনে ক্লিক করার সাথে সাথেই পেজ রিফ্রেশ ছাড়া আপডেট হবে (Optimistic Update)
  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this pending order?"))
      return;

    const previousOrders = [...orders];

    // ১. সার্ভারের উত্তরের আগেই সাথে সাথেই স্ক্রিনে Cancelled দেখানো হচ্ছে
    setOrders((prev) =>
      prev.map((o) => (o._id === orderId ? { ...o, status: "Cancelled" } : o))
    );

    try {
      // ২. ব্যাকএন্ড ডাটাবেসে ক্যান্সেল রিকোয়েস্ট পাঠানো হচ্ছে
      await API.put(`/payments/my-orders/${orderId}/cancel`);
      showToast?.("Order cancelled successfully.", "error");
      fetchMyOrders();
    } catch (error) {
      // কোনো এরর হলে আগের অবস্থায় ফিরিয়ে নেওয়া হবে
      setOrders(previousOrders);
      showToast?.(
        error.response?.data?.message || "Could not cancel order.",
        "error"
      );
    }
  };
  // প্রতিটি স্ট্যাটাসে কয়টি করে অর্ডার আছে তা গণনা করা হচ্ছে
  const orderCounts = {
    All: orders.length,
    Pending: orders.filter(
      (o) => (o.status || "Pending") === "Pending" && !o.isDelivered
    ).length,
    Processing: orders.filter((o) => o.status === "Processing").length,
    Delivered: orders.filter(
      (o) => o.status === "Delivered" || o.isDelivered
    ).length,
  };

  // সিলেক্ট করা ট্যাব অনুযায়ী অর্ডার ফিল্টার
  const filteredOrders = orders.filter((o) => {
    const st = o.status || (o.isDelivered ? "Delivered" : "Pending");
    return statusFilter === "All" || st === statusFilter;
  });

  // পেজিনেশন হিসাব
  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / ORDERS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ORDERS_PER_PAGE;
  const paginatedOrders = filteredOrders.slice(
    startIndex,
    startIndex + ORDERS_PER_PAGE
  );

  // Admin বা Owner হলে সরাসরি Admin Panel-এ পাঠিয়ে দেবে
  if (user?.isAdmin || user?.isOwner) {
    return <Navigate to="/admin" replace />;
  }

  if (!user) {
    return (
      <div className="text-center py-20 space-y-4">
        <p className="text-sm font-bold text-slate-600">
          Please login to view your orders.
        </p>
        <Link to="/login" className="btn-primary px-6 py-2.5 text-xs">
          Login Now
        </Link>
      </div>
    );
  }

  const filterTabs = [
    { key: "All", label: "All", count: orderCounts.All },
    { key: "Pending", label: "Pending", count: orderCounts.Pending },
    { key: "Processing", label: "Processing", count: orderCounts.Processing },
    { key: "Delivered", label: "Delivered", count: orderCounts.Delivered },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      {/* হেডার ও লাইভ সংখ্যাসহ স্ট্যাটাস ফিল্টার ট্যাব */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 flex items-center">
            <Package className="w-6 h-6 text-primary mr-2.5" />
            My Orders & Delivery Tracker
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track live project milestones, download official PDF invoices, and
            rate completed deliveries.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const isActive = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.key);
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all inline-flex items-center space-x-1.5 ${
                  isActive
                    ? "bg-slate-900 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white text-slate-800 border border-slate-200/80"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* অর্ডার তালিকা */}
      {loading ? (
        <div className="text-center py-16 text-xs font-bold text-slate-400">
          Loading your orders...
        </div>
      ) : paginatedOrders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-3">
          <p className="text-sm font-bold text-slate-700">
            No orders found in "{statusFilter}".
          </p>
          <Link
            to="/digital-products"
            className="inline-block btn-primary px-5 py-2.5 text-xs"
          >
            Browse Digital Products & Services
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {paginatedOrders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              onCancelOrder={handleCancelOrder}
              onReviewSuccess={() =>
                showToast?.(
                  "Thank you! Your verified review has been published.",
                  "success"
                )
              }
            />
          ))}
        </div>
      )}

      {/* পেজিনেশন */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2 text-xs">
          <span className="text-slate-500 font-semibold">
            Page {safePage} of {totalPages} ({filteredOrders.length} orders)
          </span>
          <div className="flex space-x-2">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 font-bold disabled:opacity-40 inline-flex items-center cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5 mr-1" /> Prev
            </button>
            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 font-bold disabled:opacity-40 inline-flex items-center cursor-pointer"
            >
              Next <ChevronRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
