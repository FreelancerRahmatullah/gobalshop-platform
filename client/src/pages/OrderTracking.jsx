import React, { useState, useEffect, useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import OrderCard from "../components/orders/OrderCard";
import OrderTrackerHeader from "../components/orders/OrderTrackerHeader";
import ConfirmModal from "../components/ConfirmModal";
import useSeo from "../utils/useSeo";

const ORDERS_PER_PAGE = 5;

export default function OrderTracking() {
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
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [cancelOrderId, setCancelOrderId] = useState(null);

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

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("payment") === "success") {
      clearCart?.();
      showToast?.(
        "Payment successful! Your order has been confirmed.",
        "success",
      );
      window.history.replaceState({}, document.title, "/orders");
    }
    if (user && !user.isAdmin && !user.isOwner) fetchMyOrders();
  }, [user]);

  // বাটনে ক্লিক করলে সুন্দর কাস্টম পপ-আপ ওপেন হবে
  const handleCancelOrder = (orderId) => {
    setCancelOrderId(orderId);
  };

  // কাস্টমার পপ-আপে "Yes, Cancel Order" চাপলে অর্ডারটি ক্যান্সেল হবে
  const confirmCancelOrder = async () => {
    const orderId = cancelOrderId;
    setCancelOrderId(null);
    if (!orderId) return;

    const previousOrders = [...orders];
    setOrders((prev) =>
      prev.map((o) => (o._id === orderId ? { ...o, status: "Cancelled" } : o)),
    );

    try {
      await API.put(`/payments/my-orders/${orderId}/cancel`);
      showToast?.("Order cancelled successfully.", "success");
      fetchMyOrders();
    } catch (error) {
      setOrders(previousOrders);
      showToast?.(
        error.response?.data?.message || "Could not cancel order.",
        "error",
      );
    }
  };

  const orderCounts = {
    All: orders.length,
    Pending: orders.filter(
      (o) => (o.status || "Pending") === "Pending" && !o.isDelivered,
    ).length,
    Processing: orders.filter((o) => o.status === "Processing").length,
    Delivered: orders.filter((o) => o.status === "Delivered" || o.isDelivered)
      .length,
    Cancelled: orders.filter((o) => o.status === "Cancelled").length,
  };

  const filteredOrders = orders.filter((o) => {
    const st = o.status || (o.isDelivered ? "Delivered" : "Pending");
    const matchStatus = statusFilter === "All" || st === statusFilter;
    const q = searchTerm.toLowerCase().trim();
    if (!q) return matchStatus;

    const shortId = o._id?.slice(-8).toLowerCase() || "";
    const itemsText = (o.orderItems || [])
      .map((i) => i.title?.toLowerCase())
      .join(" ");
    return matchStatus && (shortId.includes(q) || itemsText.includes(q));
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / ORDERS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ORDERS_PER_PAGE;
  const paginatedOrders = filteredOrders.slice(
    startIndex,
    startIndex + ORDERS_PER_PAGE,
  );

  if (user?.isAdmin || user?.isOwner) return <Navigate to="/admin" replace />;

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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <OrderTrackerHeader
        orderCounts={orderCounts}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setCurrentPage={setCurrentPage}
      />

      {loading ? (
        <div className="text-center py-16 text-xs font-bold text-slate-400">
          Loading your orders...
        </div>
      ) : paginatedOrders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-3">
          <p className="text-sm font-bold text-slate-700">
            No orders found matching your filter.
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
                  "success",
                )
              }
            />
          ))}
        </div>
      )}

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
      <ConfirmModal
        isOpen={Boolean(cancelOrderId)}
        title="Cancel Pending Order?"
        message="Are you sure you want to cancel this pending order? This action cannot be undone."
        confirmText="Yes, Cancel Order"
        cancelText="Keep Order"
        isDanger={true}
        onConfirm={confirmCancelOrder}
        onCancel={() => setCancelOrderId(null)}
      />
    </div>
  );
}
