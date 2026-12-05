const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    orderItems: [
      {
        title: { type: String, required: true },
        qty: { type: Number, required: true, default: 1 },
        image: { type: String, default: "/logo.png" },
        price: { type: Number, required: true },
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: false,
        },
      },
    ],
    paymentMethod: {
      type: String,
      required: true,
    },
    shippingAddress: {
      type: String,
      default: "Digital Delivery",
    },
    couponCode: {
      type: String,
      default: "",
    },
    discountAmount: {
      type: Number,
      default: 0,
    },
    transactionId: {
      type: String,
      default: "",
    },
    paymentResult: {
      id: { type: String },
      status: { type: String },
      update_time: { type: String },
      email_address: { type: String },
    },
    totalPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    isPaid: {
      type: Boolean,
      required: true,
      default: false,
    },
    paidAt: {
      type: Date,
    },
    status: {
      type: String,
      required: true,
      default: "Pending", // Pending, Processing, Delivered, Cancelled
    },
    deliveryLink: {
      type: String,
      default: "", // মূল অর্ডার লেভেলে সোর্স কোড বা প্রজেক্ট ডাউনলোড লিংক
    },
    isDelivered: {
      type: Boolean,
      required: true,
      default: false,
    },
    deliveredAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

// ১. পেমেন্ট না করা পরিত্যক্ত Pending অর্ডার ২৪ ঘণ্টা পর অটো-ডিলিট হবে
orderSchema.index(
  { createdAt: 1 },
  {
    expireAfterSeconds: 86400, // ২৪ ঘণ্টা (সেকেন্ডে)
    partialFilterExpression: { isPaid: false, status: "Pending" },
  },
);

// ২. ক্যান্সেল করা অর্ডার ৭ দিন পর ডাটাবেস থেকে অটো-ডিলিট হবে
orderSchema.index(
  { updatedAt: 1 },
  {
    expireAfterSeconds: 604800, // ৭ দিন
    partialFilterExpression: { status: "Cancelled" },
  },
);

module.exports = mongoose.model("Order", orderSchema);
