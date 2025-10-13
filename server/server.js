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
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await registerModel.findOne({ email });

    if (user) {
      if (user.password === password) {
        res.json("Success");
      } else {
        res.json("Incorrect Password");
      }
    } else {
      res.json("No record existing");
    }
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json("Internal Server Error");
  }
});

app.post("/register", async (req, res) => {
  try {
    const registeredUser = await registerModel.create(req.body);
    res.json(registeredUser);
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json("Error registering user");
  }
});

app.use("/api", allData);
app.use("/", (req, res) => {
  res.status(404).json({ message: "data not found" });
});
app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
