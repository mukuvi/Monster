import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { createDB } from "./config/db.js";

import { authRoutes } from "./routes/authRoutes.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
app.use(cors());
app.use(express.json());

createDB();
app.use("/", authRoutes);
app.use("/", (req, res) => {
  res.status(404).json({ message: "data not found" });
});
app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
