const nodemailer = require("nodemailer");

const sendAutoEmail = async ({ to, subject, html }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("EMAIL_USER or EMAIL_PASS is missing in Render Environment!");
  }

  // Render ক্লাউড সার্ভারের জন্য সরাসরি ://gmail.com পোর্ট 465 ও টাইমআউট কনফিগারেশন
  const transporter = nodemailer.createTransport({
    host: "://gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER.trim(),
      pass: process.env.EMAIL_PASS.replace(/\s+/g, ""), // স্পেস থাকলে অটো মুছে ফেলবে
    },
    connectionTimeout: 10000, // ১০ সেকেন্ডের বেশি আটকে থাকবে না
    greetingTimeout: 10000,
    socketTimeout: 10000,
  });

  await transporter.sendMail({
    from: `"GobalShop.com" <${process.env.EMAIL_USER.trim()}>`,
    to,
    subject,
    html,
  });
};

module.exports = sendAutoEmail;
