import React from "react";
import { Package, Search } from "lucide-react";

export default function OrderTrackerHeader({
  orderCounts,
  statusFilter,
  setStatusFilter,
  searchTerm,
  setSearchTerm,
  setCurrentPage,
}) {
  const filterTabs = [
    { key: "All", label: "All", count: orderCounts.All || 0 },
    { key: "Pending", label: "Pending", count: orderCounts.Pending || 0 },
    { key: "Processing", label: "Processing", count: orderCounts.Processing || 0 },
    { key: "Delivered", label: "Delivered", count: orderCounts.Delivered || 0 },
    { key: "Cancelled", label: "Cancelled", count: orderCounts.Cancelled || 0 },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 flex items-center">
            <Package className="w-6 h-6 text-primary mr-2.5" />
            My Orders & Delivery Tracker
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track live project milestones, download official PDF invoices, and rate completed deliveries.
          </p>
        </div>

        {/* প্রোডাক্ট বা অর্ডার আইডি খোঁজার সার্চ বার */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            id="customerOrderSearch"
            name="customerOrderSearch"
            type="text"
            placeholder="Search Order ID or Item..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary"
          />
        </div>
      </div>

      {/* স্ট্যাটাস ফিল্টার ট্যাব (Cancelled সহ) */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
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
  );
}
