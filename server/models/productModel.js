import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  imageUrl: String,
  createdAt: { type: Date, default: Date.now },
});

export const productModel = mongoose.model("Product", productSchema);
