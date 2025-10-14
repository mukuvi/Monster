import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { createDB } from "./config/db.js";

import { authRoutes } from "./routes/authRoutes.js";
import { monsterOrderController } from "./controllers/monsterOrderController.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
app.use(cors());
app.use(express.json());

createDB();
app.use("/auth", authRoutes);

app.use("/monster", monsterOrderController);
app.use((req, res) => {
  res.status(404).json({ message: "Data not found" });
});
app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
