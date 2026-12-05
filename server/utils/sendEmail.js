const nodemailer = require("nodemailer");

const sendAutoEmail = async ({ to, subject, html }) => {
  // ১. লাইভ Render সার্ভারে থাকলে Google Apps Script GET রিকোয়েস্ট দিয়ে ইমেইল পাঠাবে
  if (process.env.GMAIL_WEBHOOK_URL) {
    const baseUrl = process.env.GMAIL_WEBHOOK_URL.trim();
    const params = new URLSearchParams({
      to: to.trim(),
      subject,
      html,
    });

    const response = await fetch(`${baseUrl}?${params.toString()}`, {
      method: "GET",
      redirect: "follow",
    });

    const text = await response.text();
    let result = {};
    try {
      result = JSON.parse(text);
    } catch {
      throw new Error("Invalid response from Gmail Script. Check GMAIL_WEBHOOK_URL (/exec link).");
    }

    if (!response.ok || result.success === false) {
      throw new Error(result.error || "Gmail Script failed to send email.");
    }
    return;
  }

  // ২. লোকাল কম্পিউটারে চালালে Nodemailer ব্যবহার করবে
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  await transporter.sendMail({
    from: `"GobalShop.com" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};

module.exports = sendAutoEmail;
