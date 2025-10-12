import express, { json } from "express";
import dotenv from "dotenv";
import cors from "cors";
import { createDB } from "./config/db.js";
import { allData } from "./routes/allData.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
app.use(cors());
app.use(json());

createDB();
// app.get("/api", (req, res) => {
//   res.send("HEy");
// });

app.use("/api", allData);
app.use("/", (req, res) => {
  res.status(404).json({ message: "data not found" });
});
app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
