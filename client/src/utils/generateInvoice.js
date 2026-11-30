export const downloadOrderInvoice = (order, customerInfo = {}) => {
  const orderId = order._id ? order._id.toUpperCase() : 'N/A';
  const date = order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  }) : new Date().toLocaleDateString();

  const cusName = order.user?.name || customerInfo.name || 'Valued Client';
  const cusEmail = order.user?.email || customerInfo.email || 'Verified Customer';

  const itemsRows = (order.orderItems || []).map((item, idx) => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">${idx + 1}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">${item.title}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: center;">${item.qty || 1}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: right;">$${Number(item.price).toFixed(2)}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: bold;">$${(Number(item.price) * (item.qty || 1)).toFixed(2)}</td>
    </tr>
  `).join('');

  const invoiceWindow = window.open('', '_blank', 'width=850,height=900');
  invoiceWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice #${orderId.slice(-8)} - GobalShop.com</title>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; padding: 40px; margin: 0; }
        .header { display: flex; justify-content: space-between; border-bottom: 2px solid #10b981; padding-bottom: 20px; margin-bottom: 30px; }
        .brand { font-size: 26px; font-weight: 900; color: #0f172a; }
        .brand span { color: #10b981; }
        .badge { display: inline-block; background: #ecfdf5; color: #059669; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: bold; text-transform: uppercase; }
        .meta { display: flex; justify-content: space-between; margin-bottom: 30px; font-size: 13px; line-height: 1.6; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 25px; }
        th { background: #f8fafc; text-align: left; padding: 12px; border-bottom: 2px solid #cbd5e1; text-transform: uppercase; font-size: 11px; color: #475569; }
        .total-box { text-align: right; font-size: 18px; font-weight: 900; padding-top: 10px; border-top: 2px solid #0f172a; }
        .footer { margin-top: 50px; text-align: center; font-size: 11px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 15px; }
        @media print { body { padding: 15px; } }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <div class="brand">GobalShop<span>.com</span></div>
          <div style="font-size: 12px; color: #64748b; margin-top: 4px;">Global Software Engineering & Digital Asset Studio</div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 20px; font-weight: 900; letter-spacing: 1px;">OFFICIAL INVOICE</div>
          <div style="font-size: 12px; color: #475569; margin-top: 4px;">Ref: #${orderId}</div>
          <div style="margin-top: 6px;"><span class="badge">${order.status || 'Confirmed'} • ${order.isPaid ? 'PAID' : 'PENDING'}</span></div>
        </div>
      </div>

      <div class="meta">
        <div>
          <strong style="color: #64748b; font-size: 11px; text-transform: uppercase;">Billed To:</strong><br/>
          <strong>${cusName}</strong><br/>
          ${cusEmail}
        </div>
        <div style="text-align: right;">
          <strong style="color: #64748b; font-size: 11px; text-transform: uppercase;">Invoice Details:</strong><br/>
          Date: <strong>${date}</strong><br/>
          Payment Rail: <strong>${order.paymentMethod || 'Digital Gateway'}</strong>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Service / Digital Asset Description</th>
            <th style="text-align: center;">Qty</th>
            <th style="text-align: right;">Unit Price</th>
            <th style="text-align: right;">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${itemsRows}
        </tbody>
      </table>

      <div class="total-box">
        Total Amount Paid: <span style="color: #10b981;">$${Number(order.totalPrice).toFixed(2)} USD</span>
      </div>

      <div class="footer">
        Thank you for choosing GobalShop.com. This is a computer-generated official receipt.<br/>
        For 24/7 Support, quote Order Reference <strong>#${orderId.slice(-8)}</strong>.
      </div>

      <script>
        window.onload = function() { window.print(); };
      </script>
    </body>
    </html>
  `);
  invoiceWindow.document.close();
};
