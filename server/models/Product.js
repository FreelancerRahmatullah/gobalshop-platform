const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
  },
  { timestamps: true },
);

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    productType: {
      type: String,
      enum: ["Physical", "Digital", "Service"],
      default: "Physical",
    },
    brand: { type: String, default: "Official" },
    category: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, default: 0.0 },
    originalPrice: { type: Number, default: 0.0 },
    countInStock: { type: Number, required: true, default: 10 },
    image: { type: String, required: true },
    downloadUrl: { type: String, default: "" },
    fileType: { type: String, default: "" },
    deliveryDays: { type: String, default: "" },
    revisions: { type: String, default: "" },
    inStock: { type: Boolean, required: true, default: true },
    reviews: [reviewSchema],
    rating: { type: Number, required: true, default: 5.0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
