// import mongoose from "mongoose";

import mongoose, { mongo } from "mongoose";

// const productSchema = new mongoose.Schema({
//   name: String,
//   type: String,
//   price: Number,
//   image: String,
// });

// export const Product = mongoose.model("Product", productSchema);

import mongoose from "mongoose";

const productSchema = mongoose.Schema({
  Name: { String },
  price: { Number },
});

export const productModel = mongoose.model("Product", productSchema);
