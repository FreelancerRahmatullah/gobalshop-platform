import React from 'react';
import { ShoppingBag, Search, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

export function AdminOrderHeader({
  totalCount,
  statusCounts = {},
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  setCurrentPage,
  fetchOrders,
}) {
  const tabs = [
    { key: 'All', label: 'All', count: statusCounts.All || 0 },
    { key: 'Pending', label: 'Pending', count: statusCounts.Pending || 0 },
    { key: 'Processing', label: 'Processing', count: statusCounts.Processing || 0 },
    { key: 'Delivered', label: 'Delivered', count: statusCounts.Delivered || 0 },
    { key: 'Cancelled', label: 'Cancelled', count: statusCounts.Cancelled || 0 },
  ];

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-base font-black text-slate-900 flex items-center">
          <ShoppingBag className="w-5 h-5 text-primary mr-2" />
          Live Orders ({totalCount})
        </h2>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <div className="relative flex-grow md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search ID, Product, or Customer..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-hidden focus:border-primary"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <button
            type="button"
            onClick={fetchOrders}
            className="bg-emerald-50 hover:bg-emerald-100 text-primary text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1 cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* প্রতিটি স্ট্যাটাসের লাইভ সংখ্যাসহ ফিল্টার ট্যাব */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4">
        {tabs.map((tab) => {
          const isActive = statusFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setStatusFilter(tab.key);
                setCurrentPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center space-x-1.5 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-700'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

export function AdminOrderPagination({ safePage, totalPages, startIndex, perPage, totalItems, setCurrentPage }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
      <span className="text-slate-500 font-semibold">
        Showing {startIndex + 1}–{Math.min(startIndex + perPage, totalItems)} of {totalItems} orders
      </span>

      <div className="flex items-center space-x-2">
        <button
          type="button"
          disabled={safePage === 1}
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          className="px-3 py-1.5 rounded-xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 inline-flex items-center cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5 mr-1" /> Prev
        </button>
        <span className="font-black text-slate-900 px-2">
          Page {safePage} of {totalPages}
        </span>
        <button
          type="button"
          disabled={safePage === totalPages}
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          className="px-3 py-1.5 rounded-xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 inline-flex items-center cursor-pointer"
        >
          Next <ChevronRight className="w-3.5 h-3.5 ml-1" />
        </button>
      </div>
    </div>
  );
}
