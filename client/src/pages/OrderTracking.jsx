import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import API from '../utils/api';
import OrderCard from '../components/orders/OrderCard';

export default function OrderTracking() {
  const { user } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMyOrders = async () => {
    try {
      const { data } = await API.get('/payments/my-orders');
      setOrders(data);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) loadMyOrders();
  }, [user]);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      await API.put(`/payments/cancel-order/${orderId}`);
      alert('✅ Order has been cancelled.');
      loadMyOrders();
    } catch (error) {
      alert(error.response?.data?.message || '❌ Cannot cancel order once processing has started.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <h1 className="text-2xl font-black text-slate-900 text-center">Global Order Tracking Panel</h1>

      {loading ? (
        <div className="text-center py-12 text-sm text-slate-400">Loading your orders...</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 text-slate-400">
          You have no orders yet.
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              user={user}
              onCancel={handleCancelOrder}
            />
          ))}
        </div>
      )}
    </div>
  );
}
