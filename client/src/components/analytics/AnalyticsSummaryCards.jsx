import React from 'react';
import {
  DollarSign, TrendingUp, Calendar, BarChart3,
  CheckCircle2, Clock, RefreshCw, XCircle
} from 'lucide-react';

export default function AnalyticsSummaryCards({
  totalSales = 0,
  deliveredCount = 0,
  todaySales = 0,
  last7DaysSales = 0,
  last30DaysSales = 0,
  statusStats = {},
}) {
  // ১. উপরের ৪টি প্রধান রেভিনিউ KPI কার্ড (Stripe / Vercel স্টাইল)
  const kpiCards = [
    {
      label: 'Total Net Revenue',
      value: `$${Number(totalSales).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtext: `From ${deliveredCount} completed orders`,
      icon: DollarSign,
      iconBg: 'bg-emerald-50 text-primary border-emerald-200/80',
      highlight: true,
    },
    {
      label: "Today's Revenue",
      value: `$${Number(todaySales).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtext: 'Settled in last 24 hours',
      icon: TrendingUp,
      iconBg: 'bg-sky-50 text-sky-600 border-sky-200/80',
    },
    {
      label: 'Last 7 Days',
      value: `$${Number(last7DaysSales).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtext: 'Weekly delivered volume',
      icon: Calendar,
      iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
    },
    {
      label: 'Last 30 Days',
      value: `$${Number(last30DaysSales).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtext: 'Monthly revenue run-rate',
      icon: BarChart3,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
    },
  ];

  // ২. নিচের ৪টি স্ট্যাটাস সামারি আইটেম (একটি ইউনিফাইড বারের ভেতর)
  const statusItems = [
    {
      label: 'Delivered',
      count: statusStats.Delivered?.count || deliveredCount || 0,
      amount: statusStats.Delivered?.amount ?? totalSales,
      icon: CheckCircle2,
      dotColor: 'bg-emerald-500',
      textColor: 'text-emerald-700',
    },
    {
      label: 'Pending',
      count: statusStats.Pending?.count || 0,
      amount: statusStats.Pending?.amount || 0,
      icon: Clock,
      dotColor: 'bg-amber-500',
      textColor: 'text-amber-700',
    },
    {
      label: 'Processing',
      count: statusStats.Processing?.count || 0,
      amount: statusStats.Processing?.amount || 0,
      icon: RefreshCw,
      dotColor: 'bg-sky-500',
      textColor: 'text-sky-700',
    },
    {
      label: 'Cancelled',
      count: statusStats.Cancelled?.count || 0,
      amount: statusStats.Cancelled?.amount || 0,
      icon: XCircle,
      dotColor: 'bg-rose-500',
      textColor: 'text-rose-700',
    },
  ];

  return (
    <div className="space-y-3.5">
      {/* উপরের ৪টি পরিচ্ছন্ন KPI কার্ড */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {kpiCards.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`bg-white rounded-2xl p-5 border transition-all hover:shadow-sm ${
                item.highlight
                  ? 'border-emerald-300/90 ring-2 ring-emerald-500/10'
                  : 'border-slate-200/80'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  {item.label}
                </span>
                <div className={`w-8 h-8 rounded-xl border flex items-center justify-center ${item.iconBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="text-2xl font-black text-slate-900 tracking-tight">
                {item.value}
              </div>
              <p className="text-[11px] font-medium text-slate-400 mt-1">
                {item.subtext}
              </p>
            </div>
          );
        })}
      </div>

      {/* নিচের ইউনিফাইড অর্ডার স্ট্যাটাস সামারি বার (৪টি আলাদা ভারী বক্সের বদলে ১টি স্লিক প্যানেল) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 px-5 py-3.5 grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
        {statusItems.map((st, idx) => (
          <div
            key={idx}
            className={`flex items-center justify-between ${idx > 0 ? 'pt-2 sm:pt-0 lg:pl-5' : ''}`}
          >
            <div className="flex items-center space-x-2">
              <span className={`w-2 h-2 rounded-full ${st.dotColor}`} />
              <div>
                <span className="text-[11px] font-bold text-slate-500 block leading-none">
                  {st.label} ({st.count})
                </span>
                <span className={`text-sm font-black mt-1 block ${st.textColor}`}>
                  ${Number(st.amount).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
