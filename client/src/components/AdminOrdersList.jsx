import React, { useState, useContext } from 'react';
import API from '../utils/api';
import { AppContext } from '../context/AppContext';
import AdminOrderRow from './orders/AdminOrderRow';
import { AdminOrderHeader, AdminOrderPagination } from './orders/AdminOrderControls';

const ITEMS_PER_PAGE = 8;

export default function AdminOrdersList({ orders = [], setOrders, fetchOrders }) {
  const { showToast } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [updatingId, setUpdatingId] = useState(null);

  // প্রতিটি স্ট্যাটাসের লাইভ সংখ্যা গণনা
  const statusCounts = {
    All: orders.length,
    Pending: orders.filter((o) => (o.status || 'Pending') === 'Pending' && !o.isDelivered).length,
    Processing: orders.filter((o) => o.status === 'Processing').length,
    Delivered: orders.filter((o) => o.status === 'Delivered' || o.isDelivered).length,
    Cancelled: orders.filter((o) => o.status === 'Cancelled').length,
  };

  // সার্চ এবং স্ট্যাটাস ট্যাব অনুযায়ী অর্ডার ফিল্টার
  const filteredOrders = orders.filter((order) => {
    const currentStatus = order.status || (order.isDelivered ? 'Delivered' : 'Pending');
    const matchesStatus = statusFilter === 'All' || currentStatus === statusFilter;

    const q = searchTerm.toLowerCase().trim();
    if (!q) return matchesStatus;

    const shortId = order._id?.slice(-8).toLowerCase() || '';
    const custName = order.user?.name?.toLowerCase() || '';
    const custEmail = order.user?.email?.toLowerCase() || '';
    const itemsText = (order.orderItems || []).map((i) => i.title?.toLowerCase()).join(' ');

    return (
      matchesStatus &&
      (shortId.includes(q) || custName.includes(q) || custEmail.includes(q) || itemsText.includes(q))
    );
  });

  // পেজিনেশন হিসাব
  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // স্ট্যাটাস ও ডেলিভারি ডাউনলোড লিংক সাথে সাথে আপডেট করার ফাংশন (Optimistic UI)
  const handleStatusChange = async (orderId, newStatus, deliveryLink) => {
    const previousOrders = [...orders];
    setUpdatingId(orderId);

    // ১. সার্ভারের উত্তরের আগেই স্ক্রিনে সাথে সাথে আপডেট দেখানো হচ্ছে
    if (typeof setOrders === 'function') {
      setOrders((prev) =>
        prev.map((o) =>
          o._id === orderId
            ? {
                ...o,
                status: newStatus,
                deliveryLink: deliveryLink !== undefined ? deliveryLink.trim() : o.deliveryLink,
                isDelivered: newStatus === 'Delivered' ? true : o.isDelivered,
                isPaid: newStatus === 'Delivered' ? true : o.isPaid,
                deliveredAt: newStatus === 'Delivered' ? new Date().toISOString() : o.deliveredAt,
              }
            : o
        )
      );
    }

    try {
      // ২. ব্যাকএন্ড সার্ভারে নতুন স্ট্যাটাস ও ডাউনলোড লিংক পাঠানো হচ্ছে
      await API.put(`/payments/orders/${orderId}/status`, {
        status: newStatus,
        deliveryLink,
      });

      showToast?.(
        deliveryLink
          ? `Order updated to ${newStatus} & delivery link saved!`
          : `Order updated to ${newStatus}!`,
        'success'
      );

      if (typeof fetchOrders === 'function') fetchOrders();
    } catch (error) {
      // কোনো এরর হলে আগের অবস্থায় ফিরিয়ে নেওয়া হবে
      if (typeof setOrders === 'function') setOrders(previousOrders);
      showToast?.(error.response?.data?.message || 'Failed to update order.', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
      <AdminOrderHeader
        totalCount={filteredOrders.length}
        statusCounts={statusCounts}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        setCurrentPage={setCurrentPage}
        fetchOrders={fetchOrders}
      />

      {paginatedOrders.length === 0 ? (
        <div className="text-center py-12 text-xs text-slate-400">
          No orders found matching this filter.
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {paginatedOrders.map((order) => (
            <AdminOrderRow
              key={order._id}
              order={order}
              updatingId={updatingId}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      <AdminOrderPagination
        safePage={safePage}
        totalPages={totalPages}
        startIndex={startIndex}
        perPage={ITEMS_PER_PAGE}
        totalItems={filteredOrders.length}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
