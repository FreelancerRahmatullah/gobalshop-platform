import React, { useState } from 'react';
import { BarChart2, ChevronDown, ChevronUp, Calendar, RotateCcw, Download } from 'lucide-react';
import AnalyticsSummaryCards from './analytics/AnalyticsSummaryCards';
import AnalyticsCharts from './analytics/AnalyticsCharts';
import { calculateAnalyticsData } from '../utils/analyticsHelper';
import { exportOrdersToCSV } from '../utils/exportCsvHelper';

export default function AdminAnalyticsPanel({ orders = [] }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // ইউটিলিটি ফাংশন থেকে সব হিসাব নেওয়া হচ্ছে
  const stats = calculateAnalyticsData(orders, startDate, endDate);

  const rangeTitle = stats.hasCustomRange
    ? `Selected Range: ${new Date(startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${new Date(endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
    : '7-Day Revenue Trajectory';

  return (
    <div className="space-y-4">
      {/* টপ কন্ট্রোল, তারিখ ফিল্টার, CSV এক্সপোর্ট ও চার্ট টগল বার */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-1">
        <div className="flex items-center space-x-2">
          <BarChart2 className="w-4 h-4 text-primary" />
          <span className="text-xs font-black uppercase tracking-wider text-slate-700">
            Financial Overview & Live Metrics
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-white border border-slate-200/90 rounded-xl px-2.5 py-1 text-[11px] shadow-2xs space-x-1.5">
            <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="bg-transparent font-bold text-slate-700 focus:outline-hidden cursor-pointer"
            />
            <span className="text-slate-400 font-bold">→</span>
            <input
              type="date"
              value={endDate}
              min={startDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="bg-transparent font-bold text-slate-700 focus:outline-hidden cursor-pointer"
            />
            {(startDate || endDate) && (
              <button
                type="button"
                onClick={() => { setStartDate(''); setEndDate(''); }}
                className="text-red-500 hover:text-red-700 pl-1 cursor-pointer"
                title="Reset Date Filter"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => exportOrdersToCSV(orders, startDate, endDate)}
            className="text-[11px] font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl inline-flex items-center space-x-1 cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-[11px] font-bold text-slate-600 hover:text-primary bg-white border border-slate-200/80 px-3 py-1.5 rounded-xl inline-flex items-center space-x-1 cursor-pointer shadow-2xs transition-colors"
          >
            <span>{isExpanded ? 'Hide Charts' : 'Show Charts'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <AnalyticsSummaryCards
        totalSales={stats.totalSales}
        deliveredCount={stats.deliveredCount}
        todaySales={stats.todaySales}
        last7DaysSales={stats.last7DaysSales}
        last30DaysSales={stats.last30DaysSales}
        statusStats={stats.statusStats}
      />

      {isExpanded && (
        <AnalyticsCharts
          dailyBreakdown={stats.rangeChartData}
          monthlyBreakdown={stats.monthlyBreakdown}
          last7DaysSales={stats.rangeTotalSales}
          rangeOrderCount={stats.rangeChartData.reduce((s, d) => s + d.count, 0)}
          rangeTitle={rangeTitle}
        />
      )}
    </div>
  );
}
