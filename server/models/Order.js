const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User", // এটি ইউজার মডেলের সাথে কানেক্ট করবে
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
        status: { type: String, default: "Pending" },
        deliveryLink: { type: String, default: "" },
      },
    ],

    paymentMethod: {
      type: String,
      required: true, // Stripe, PayPal, or Crypto
    },
    shippingAddress: {
      type: String,
      default: "Digital / Instant Delivery",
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
    shippingAddress: { type: String, default: "Digital Delivery" },
    status: {
      type: String,
      required: true,
      default: "Pending", // Pending, Processing, Delivered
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

module.exports = mongoose.model("Order", orderSchema);
