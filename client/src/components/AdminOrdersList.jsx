import React, { useState } from 'react';
import API from '../utils/api';
import AdminOrderRow from './orders/AdminOrderRow';
import { AdminOrderHeader, AdminOrderPagination } from './orders/AdminOrderControls';

const ITEMS_PER_PAGE = 8;

export default function AdminOrdersList({ orders = [], fetchOrders }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [updatingId, setUpdatingId] = useState(null);

  // প্রতিটি স্ট্যাটাসে কয়টি করে অর্ডার আছে তা গণনা করা হচ্ছে
  const statusCounts = {
    All: orders.length,
    Pending: orders.filter((o) => (o.status || 'Pending') === 'Pending' && !o.isDelivered).length,
    Processing: orders.filter((o) => o.status === 'Processing').length,
    Delivered: orders.filter((o) => o.status === 'Delivered' || o.isDelivered).length,
    Cancelled: orders.filter((o) => o.status === 'Cancelled').length,
  };

  const filteredOrders = orders.filter((order) => {
    const currentStatus = order.status || (order.isDelivered ? 'Delivered' : 'Pending');
    const matchesStatus = statusFilter === 'All' || currentStatus === statusFilter;

    const q = searchTerm.toLowerCase().trim();
    if (!q) return matchesStatus;

    const shortId = order._id?.slice(-6).toLowerCase() || '';
    const custName = order.user?.name?.toLowerCase() || '';
    const custEmail = order.user?.email?.toLowerCase() || '';
    const itemsText = (order.orderItems || []).map((i) => i.title?.toLowerCase()).join(' ');

    return (
      matchesStatus &&
      (shortId.includes(q) || custName.includes(q) || custEmail.includes(q) || itemsText.includes(q))
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      await API.put(`/payments/orders/${orderId}/status`, { status: newStatus });
      await fetchOrders();
    } catch (error) {
      alert(error.response?.data?.message || '❌ Failed to update order status.');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-5">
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
