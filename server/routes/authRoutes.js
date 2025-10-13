import express from "express";
import {
  loginController,
  registerController,
} from "../controllers/authControllers.js";
export const authRoutes = express.Router();

authRoutes.post("/login", loginController);
authRoutes.post("/register", registerController);
