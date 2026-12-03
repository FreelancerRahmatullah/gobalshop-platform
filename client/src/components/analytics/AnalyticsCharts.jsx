import React, { useState } from 'react';
import { TrendingUp, Award } from 'lucide-react';

export default function AnalyticsCharts({
  dailyBreakdown = [],
  monthlyBreakdown = [],
  last7DaysSales = 0,
  rangeTitle = '7-Day Revenue Trajectory',
  rangeOrderCount = 0,
}) {
  const [hoveredDay, setHoveredDay] = useState(null);
  const [hoveredMonth, setHoveredMonth] = useState(null);

  const maxDaily = Math.max(...dailyBreakdown.map((d) => d.amount), 10);
  const svgW = 320;
  const svgH = 110;
  const padX = 16;
  const padY = 16;

  const dailyPoints = dailyBreakdown.map((d, idx) => {
    const x =
      dailyBreakdown.length > 1
        ? padX + (idx / (dailyBreakdown.length - 1)) * (svgW - padX * 2)
        : svgW / 2;
    const y = svgH - padY - (d.amount / maxDaily) * (svgH - padY * 2);
    return { ...d, x, y };
  });

  const linePath = dailyPoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    dailyPoints.length > 0
      ? `${linePath} L ${dailyPoints[dailyPoints.length - 1].x.toFixed(1)} ${svgH - 4} L ${dailyPoints[0].x.toFixed(1)} ${svgH - 4} Z`
      : '';

  const total6Months = monthlyBreakdown.reduce((s, m) => s + m.amount, 0);
  const total6MonthOrders = monthlyBreakdown.reduce((s, m) => s + m.count, 0);
  const avgOrderVal = total6MonthOrders > 0 ? total6Months / total6MonthOrders : 0;
  const maxMonthly = Math.max(...monthlyBreakdown.map((m) => m.amount), 10);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* বাম পাশে: ডাইনামিক ডেট রেঞ্জ বা ৭ দিনের চার্ট */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center space-x-1.5">
              <TrendingUp className="w-4 h-4 text-primary" />
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                {rangeTitle}
              </h3>
            </div>
            <p className="text-[11px] text-slate-500 font-medium mt-0.5">
              {hoveredDay
                ? `${hoveredDay.label}: $${hoveredDay.amount.toFixed(2)} (${hoveredDay.count} orders)`
                : `${rangeOrderCount} completed orders in this period`}
            </p>
          </div>

          <div className="text-right shrink-0">
            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-black px-2.5 py-1 rounded-lg">
              ${last7DaysSales.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="relative w-full pt-2">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-32 overflow-visible">
            <defs>
              <linearGradient id="emeraldAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {[0.25, 0.5, 0.75].map((ratio, i) => (
              <line
                key={i}
                x1={padX}
                y1={svgH * ratio}
                x2={svgW - padX}
                y2={svgH * ratio}
                stroke="#f1f5f9"
                strokeWidth="1"
              />
            ))}

            {areaPath && <path d={areaPath} fill="url(#emeraldAreaGrad)" />}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {dailyPoints.map((pt, idx) => {
              const isHovered = hoveredDay?.label === pt.label;
              return (
                <g
                  key={idx}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredDay(pt)}
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isHovered ? '5' : '3.5'}
                    fill={pt.amount > 0 ? '#059669' : '#cbd5e1'}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>

          <div className="flex justify-between px-2 pt-1 border-t border-slate-100 text-[10px] font-bold text-slate-400">
            {dailyBreakdown.map((day, idx) => (
              <span
                key={idx}
                className={hoveredDay?.label === day.label ? 'text-primary font-black' : ''}
              >
                {day.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ডান পাশে: ৬ মাসের রেভিনিউ ব্রেকডাউন */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-indigo-600" />
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                6-Month Revenue Breakdown
              </h3>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {hoveredMonth
                ? `${hoveredMonth.label}: ${hoveredMonth.count} completed orders`
                : `Avg. Order Value: $${avgOrderVal.toFixed(2)} (${total6MonthOrders} orders)`}
            </p>
          </div>

          <span className="bg-slate-900 text-white text-xs font-black px-2.5 py-1 rounded-lg shrink-0">
            ${total6Months.toLocaleString('en-US', { minimumFractionDigits: 0 })}
          </span>
        </div>

        <div className="space-y-2.5 pt-1">
          {monthlyBreakdown.map((mon, idx) => {
            const pct = mon.amount > 0 ? Math.max((mon.amount / maxMonthly) * 100, 6) : 2;
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredMonth(mon)}
                onMouseLeave={() => setHoveredMonth(null)}
                className="grid grid-cols-12 items-center gap-2 text-xs group cursor-pointer"
              >
                <span className="col-span-2 text-[11px] font-bold text-slate-500 group-hover:text-slate-900">
                  {mon.label}
                </span>

                <div className="col-span-7 bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${pct}%` }}
                    className={`h-full rounded-full transition-all duration-300 ${
                      mon.amount > 0
                        ? 'bg-gradient-to-r from-indigo-600 to-emerald-500'
                        : 'bg-slate-200'
                    }`}
                  />
                </div>

                <span className="col-span-3 text-right font-mono text-[11px] font-black text-slate-800">
                  ${mon.amount.toLocaleString('en-US', { minimumFractionDigits: 0 })}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
