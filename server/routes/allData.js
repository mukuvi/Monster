import express from "express";
import { favouriteController } from "../controllers/favouriteController.js";

export const allData = express.Router();

allData.get("/data", favouriteController);
