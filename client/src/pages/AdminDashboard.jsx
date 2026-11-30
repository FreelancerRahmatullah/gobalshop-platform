import React, { useState, useEffect, useContext } from "react";
import { ShoppingBag, Package, Search, FileDown } from "lucide-react";
import { AppContext } from "../context/AppContext";
import AdminProducts from "../components/AdminProducts";
import AdminBanners from "../components/AdminBanners";
import AdminReviews from "../components/AdminReviews";
import API from "../utils/api";
import { downloadOrderInvoice } from "../utils/generateInvoice";
import AdminKycList from "../components/AdminKycList";

export default function AdminDashboard() {
  const { user } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(() => {
    return sessionStorage.getItem("adminActiveTab") || "orders";
  });

  const loadAllOrders = async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/payments/orders");
      setOrders(data);
    } catch (error) {
      console.error("Failed to load orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    sessionStorage.setItem("adminActiveTab", tabName);
  };

  useEffect(() => {
    if (user?.isAdmin) loadAllOrders();
  }, [user]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await API.put(`/payments/orders/${orderId}/status`, {
        status: newStatus,
      });
      alert(`✅ Order status updated to ${newStatus}`);
      loadAllOrders();
    } catch (error) {
      alert("❌ Failed to update order status.");
    }
  };

  // Order ID, Product Name, অথবা Customer Name/Email দিয়ে তাৎক্ষণিক সার্চ ফিল্টার
  const filteredOrders = orders.filter((order) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    const matchId = order._id?.toLowerCase().includes(q);
    const matchCustomer =
      order.user?.name?.toLowerCase().includes(q) ||
      order.user?.email?.toLowerCase().includes(q);
    const matchProduct = order.orderItems?.some(
      (item) =>
        item.title?.toLowerCase().includes(q) ||
        item.product?.toString().toLowerCase().includes(q),
    );
    return matchId || matchCustomer || matchProduct;
  });

  if (!user?.isAdmin) {
    return (
      <div className="text-center py-20 text-red-500 font-bold">
        Access Denied. Admin Only.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Admin Command Center
        </h1>
        <p className="text-sm text-slate-500">
          Manage customer orders, store inventory, reviews, and live page
          designs.
        </p>
      </div>

      {/* ট্যাব মেনু */}
      <div className="flex flex-wrap gap-6 border-b border-slate-200 mb-8 pb-2">
        <button
          onClick={() => handleTabChange("orders")}
          className={`pb-2 text-sm font-bold flex items-center cursor-pointer ${activeTab === "orders" ? "text-primary border-b-2 border-primary" : "text-slate-500"}`}
        >
          <ShoppingBag className="w-4 h-4 mr-1.5" /> Customer Orders (
          {orders.length})
        </button>
        <button
          onClick={() => handleTabChange("products")}
          className={`pb-2 text-sm font-bold flex items-center cursor-pointer ${activeTab === "products" ? "text-primary border-b-2 border-primary" : "text-slate-500"}`}
        >
          <Package className="w-4 h-4 mr-1.5" /> Product Management
        </button>
        <button
          onClick={() => handleTabChange("backgrounds")}
          className={`pb-2 text-sm font-bold flex items-center cursor-pointer ${activeTab === "backgrounds" ? "text-primary border-b-2 border-primary" : "text-slate-500"}`}
        >
          🖼️ Page Backgrounds
        </button>
        <button
          onClick={() => handleTabChange("reviews")}
          className={`pb-2 text-sm font-bold flex items-center cursor-pointer ${activeTab === "reviews" ? "text-primary border-b-2 border-primary" : "text-slate-500"}`}
        >
          ⭐ Customer Reviews
        </button>
        <button
          onClick={() => handleTabChange("kyc")}
          className={`pb-2 text-sm font-bold flex items-center cursor-pointer ${activeTab === "kyc" ? "text-primary border-b-2 border-primary" : "text-slate-500"}`}
        >
          🪪 NID Verification
        </button>
      </div>

      {activeTab === "products" ? (
        <AdminProducts />
      ) : activeTab === "backgrounds" ? (
        <AdminBanners />
      ) : activeTab === "reviews" ? (
        <AdminReviews />
      ) : activeTab === "kyc" ? (
        <AdminKycList />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
          {/* সার্চ বার ও হেডার */}
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-800 flex items-center shrink-0">
              <ShoppingBag className="w-5 h-5 text-primary mr-2" /> Live Orders
              ({filteredOrders.length})
            </h2>

            {/* সাপোর্ট টিমের জন্য সার্চ ইনপুট */}
            <div className="relative flex-grow max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search by Order ID, Product Name/ID, or Customer..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-hidden focus:border-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <button
              onClick={loadAllOrders}
              className="text-xs font-bold text-primary hover:underline cursor-pointer shrink-0"
            >
              Refresh List
            </button>
          </div>

          {loading ? (
            <div className="p-10 text-center text-sm text-slate-400">
              Loading customer orders...
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              No matching orders found for "{searchQuery}".
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredOrders.map((order) => (
                <div
                  key={order._id}
                  className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/60"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold bg-slate-900 text-white px-2.5 py-0.5 rounded">
                        #{order._id.slice(-8).toUpperCase()}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        Full ID: {order._id}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${order.isPaid ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}
                      >
                        {order.isPaid ? "Paid" : "Unpaid"} (
                        {order.paymentMethod})
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm">
                      Customer: {order.user?.name || "Customer"} (
                      {order.user?.email || "No Email"})
                    </h4>

                    <div className="text-xs text-slate-600">
                      Items:{" "}
                      {order.orderItems
                        ?.map((item) => `${item.title} (x${item.qty})`)
                        .join(", ")}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                    <div className="text-right mr-2">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">
                        Total
                      </span>
                      <span className="text-lg font-black text-slate-950">
                        ${Number(order.totalPrice).toFixed(2)}
                      </span>
                    </div>

                    {order.status === "Cancelled" ? (
                      <span className="bg-red-100 text-red-700 border border-red-200 text-xs font-black px-3.5 py-2 rounded-xl uppercase tracking-wider">
                        ❌ Cancelled by Customer
                      </span>
                    ) : (
                      <>
                        {/* শুধুমাত্র অর্ডার Delivered হলেই Invoice PDF বাটন দেখাবে */}
                        {(order.status === "Delivered" ||
                          order.isDelivered) && (
                          <button
                            type="button"
                            onClick={() => downloadOrderInvoice(order)}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer"
                            title="Download Customer PDF Invoice"
                          >
                            <FileDown className="w-3.5 h-3.5 text-primary" />
                            <span>Invoice PDF</span>
                          </button>
                        )}

                        <select
                          value={order.status || "Pending"}
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value)
                          }
                          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 cursor-pointer"
                        >
                          <option value="Pending">⏳ Pending</option>
                          <option value="Processing">⚙️ Processing</option>
                          <option value="Delivered">✅ Delivered</option>
                        </select>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
