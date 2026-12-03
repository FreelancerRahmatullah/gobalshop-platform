// Blob ব্যবহার করে নিখুঁত Excel / CSV রিপোর্ট ডাউনলোড ফাংশন
export function exportOrdersToCSV(orders = [], startDate = '', endDate = '') {
  const hasCustomRange = Boolean(startDate && endDate);

  const targetOrders = hasCustomRange
    ? orders.filter((o) => {
        const dt = new Date(o.createdAt);
        const s = new Date(startDate);
        s.setHours(0, 0, 0, 0);
        const e = new Date(endDate);
        e.setHours(23, 59, 59, 999);
        return dt >= s && dt <= e;
      })
    : orders;

  if (targetOrders.length === 0) {
    alert('⚠️ No orders available to export for the selected period.');
    return;
  }

  const headers = [
    'Order ID',
    'Date',
    'Customer Name',
    'Email',
    'Items',
    'Status',
    'Payment Method',
    'Total ($ USD)',
  ];

  const rows = targetOrders.map((o) => {
    const itemNames = (o.orderItems || [])
      .map((i) => `${i.title} (x${i.qty || 1})`)
      .join(' | ');

    return [
      `ORD-${o._id.slice(-8).toUpperCase()}`,
      new Date(o.createdAt).toLocaleDateString('en-US'),
      `"${(o.user?.name || 'Customer').replace(/"/g, '""')}"`,
      o.user?.email || '',
      `"${itemNames.replace(/"/g, '""')}"`,
      o.status || (o.isDelivered ? 'Delivered' : 'Pending'),
      `"${(o.paymentMethod || '').replace(/"/g, '""')}"`,
      Number(o.totalPrice || 0).toFixed(2),
    ];
  });

  const totalAmount = targetOrders.reduce((sum, o) => sum + Number(o.totalPrice || 0), 0);
  rows.push(['', '', '', '', '', '', 'GRAND TOTAL:', totalAmount.toFixed(2)]);

  const csvString = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `GobalShop_Sales_Report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
