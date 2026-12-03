// অর্ডার তালিকা থেকে সব KPI, স্ট্যাটাস ও চার্ট ডাটা হিসাব করার ইউটিলিটি
export function calculateAnalyticsData(orders = [], startDate = '', endDate = '') {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  // ডেলিভার্ড অর্ডার আলাদা করা
  const deliveredOrders = orders.filter((o) => o.status === 'Delivered' || o.isDelivered);

  const totalSales = deliveredOrders.reduce((s, o) => s + Number(o.totalPrice || 0), 0);
  const todaySales = deliveredOrders
    .filter((o) => new Date(o.deliveredAt || o.updatedAt || o.createdAt) >= startOfToday)
    .reduce((s, o) => s + Number(o.totalPrice || 0), 0);
  const last7DaysSales = deliveredOrders
    .filter((o) => new Date(o.deliveredAt || o.updatedAt || o.createdAt) >= sevenDaysAgo)
    .reduce((s, o) => s + Number(o.totalPrice || 0), 0);
  const last30DaysSales = deliveredOrders
    .filter((o) => new Date(o.deliveredAt || o.updatedAt || o.createdAt) >= thirtyDaysAgo)
    .reduce((s, o) => s + Number(o.totalPrice || 0), 0);

  // স্ট্যাটাস অনুযায়ী সংখ্যা ও টাকার হিসাব
  const statusStats = {
    Delivered: { count: 0, amount: 0 },
    Pending: { count: 0, amount: 0 },
    Processing: { count: 0, amount: 0 },
    Cancelled: { count: 0, amount: 0 },
  };
  orders.forEach((o) => {
    const st = o.status || (o.isDelivered ? 'Delivered' : 'Pending');
    if (statusStats[st]) {
      statusStats[st].count += 1;
      statusStats[st].amount += Number(o.totalPrice || 0);
    }
  });

  // কাস্টম তারিখ অথবা বিগত ৭ দিনের চার্ট ডাটা
  const hasCustomRange = Boolean(startDate && endDate);
  let rangeChartData = [];
  if (hasCustomRange) {
    const sDate = new Date(startDate);
    sDate.setHours(0, 0, 0, 0);
    const eDate = new Date(endDate);
    eDate.setHours(23, 59, 59, 999);
    const diffDays = Math.max(1, Math.min(31, Math.ceil((eDate - sDate) / (1000 * 60 * 60 * 24))));

    rangeChartData = Array.from({ length: diffDays }, (_, i) => {
      const dStart = new Date(sDate.getTime() + i * 24 * 60 * 60 * 1000);
      const dEnd = new Date(dStart.getTime() + 24 * 60 * 60 * 1000);
      const dayOrders = deliveredOrders.filter((o) => {
        const dt = new Date(o.deliveredAt || o.updatedAt || o.createdAt);
        return dt >= dStart && dt < dEnd;
      });
      return {
        label: dStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        amount: dayOrders.reduce((s, o) => s + Number(o.totalPrice || 0), 0),
        count: dayOrders.length,
      };
    });
  } else {
    rangeChartData = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now.getTime() - (6 - i) * 24 * 60 * 60 * 1000);
      const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
      const dayOrders = deliveredOrders.filter((o) => {
        const dt = new Date(o.deliveredAt || o.updatedAt || o.createdAt);
        return dt >= dayStart && dt < dayEnd;
      });
      return {
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        amount: dayOrders.reduce((s, o) => s + Number(o.totalPrice || 0), 0),
        count: dayOrders.length,
      };
    });
  }

  // বিগত ৬ মাসের মাসিক হিসাব
  const monthlyBreakdown = Array.from({ length: 6 }, (_, i) => {
    const mDate = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const nextMonth = new Date(mDate.getFullYear(), mDate.getMonth() + 1, 1);
    const monOrders = deliveredOrders.filter((o) => {
      const dt = new Date(o.deliveredAt || o.updatedAt || o.createdAt);
      return dt >= mDate && dt < nextMonth;
    });
    return {
      label: mDate.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      amount: monOrders.reduce((s, o) => s + Number(o.totalPrice || 0), 0),
      count: monOrders.length,
    };
  });

  const rangeTotalSales = hasCustomRange
    ? rangeChartData.reduce((s, d) => s + d.amount, 0)
    : last7DaysSales;

  return {
    deliveredCount: deliveredOrders.length,
    totalSales,
    todaySales,
    last7DaysSales,
    last30DaysSales,
    statusStats,
    hasCustomRange,
    rangeChartData,
    rangeTotalSales,
    monthlyBreakdown,
  };
}
