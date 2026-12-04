const nodemailer = require("nodemailer");

const sendAutoEmail = async ({ to, subject, html }) => {
  // ১. লাইভ Render সার্ভারে থাকলে আপনার নিজস্ব Google Apps Script Gmail দিয়ে ইমেইল পাঠাবে
  if (process.env.GMAIL_WEBHOOK_URL) {
    const response = await fetch(process.env.GMAIL_WEBHOOK_URL.trim(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to: to.trim(), subject, html }),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success === false) {
      throw new Error(result.error || "Gmail Webhook delivery failed.");
    }
    return;
  }

  // ২. লোকাল কম্পিউটারে চালালে সরাসরি Nodemailer ব্যবহার করবে
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"GobalShop.com" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};

module.exports = sendAutoEmail;
