import express from "express";
import { monsterOrderController } from "../controllers/monsterOrderController.js";

export const monsterOrderRoutes = express.Router();

monsterOrderRoutes.post("/monsterform", monsterOrderController);
