import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { createDB } from "./config/db.js";
import { allData } from "./routes/allData.js";
import { registerModel } from "./models/registerModel.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
app.use(cors());
app.use(express.json());

createDB();
app.post("/register", (req, res) => {
  registerModel
    .create(req.body)
    .then((register) => res.json(register))
    .catch((error) => res.json(error));
});
app.use("/api", allData);
app.use("/", (req, res) => {
  res.status(404).json({ message: "data not found" });
});
app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
