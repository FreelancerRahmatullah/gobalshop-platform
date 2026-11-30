import React, { useContext } from 'react';
import { ShoppingBag, MapPin, User } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import API from '../utils/api';

export default function AdminOrders() {
  const { orders, fetchOrders } = useContext(AppContext);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await API.put(`/payments/orders/${orderId}/status`, { status: newStatus });
      alert(`✅ Order status updated to: ${newStatus}`);
      fetchOrders();
    } catch (error) {
      alert('❌ Failed to update status.');
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-xs overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h2 className="text-base font-bold text-slate-800 inline-flex items-center">
          <ShoppingBag className="w-5 h-5 text-primary mr-2" /> Live Customer Orders ({orders.length})
        </h2>
        <button onClick={fetchOrders} className="text-xs font-bold text-primary hover:underline cursor-pointer">
          ↻ Refresh
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="p-16 text-center text-sm text-slate-400">No customer orders yet.</div>
      ) : (
        <div className="divide-y divide-slate-100">
          {orders.map(order => (
            <div key={order._id} className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-slate-50/50">
              <div className="space-y-2 flex-grow">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                    #{order._id.slice(-8).toUpperCase()}
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' :
                    order.status === 'Shipped' ? 'bg-purple-100 text-purple-700' :
                    order.status === 'Processing' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {order.status || 'Pending'}
                  </span>
                  <span className="text-xs font-bold text-slate-500 uppercase">• {order.paymentMethod}</span>
                </div>

                <div className="text-sm font-bold text-slate-800 flex items-center">
                  <User className="w-4 h-4 text-slate-400 mr-1.5" /> 
                  {order.user?.name || 'Customer'} ({order.user?.email})
                </div>

                <div className="text-xs text-slate-500 flex items-start">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 mr-1.5 mt-0.5 shrink-0" />
                  <span><strong>Address:</strong> {order.shippingAddress || 'Digital Delivery'}</span>
                </div>
              </div>

              <div className="flex items-center justify-between lg:flex-col lg:items-end gap-3 shrink-0">
                <span className="text-xl font-black text-slate-950">${order.totalPrice.toFixed(2)}</span>
                <select 
                  value={order.status || 'Pending'} 
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  className="bg-white border-2 border-slate-200 text-xs font-bold rounded-xl px-3 py-2 text-slate-800 cursor-pointer focus:outline-hidden focus:border-primary"
                >
                  <option value="Pending">🕒 Pending</option>
                  <option value="Processing">⚙️ Processing</option>
                  <option value="Shipped">🚚 Shipped</option>
                  <option value="Delivered">✅ Delivered</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
