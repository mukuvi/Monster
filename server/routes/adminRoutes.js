import express from "express";

import { productModel } from "../models/productModel.js";
const router = express.Router();

// Add a product (admin only)
router.post("/products", async (req, res) => {
  try {
    const { name, price, description, imageUrl } = req.body;
    const product = await productModel.create({
      name,
      price,
      description,
      imageUrl,
    });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to add product." });
  }
});

export default router;
