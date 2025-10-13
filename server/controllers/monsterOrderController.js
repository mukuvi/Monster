import { monsterFormModel } from "../models/monsterForm.js";
export const monsterOrderController = async (req, res) => {
  try {
    const monsterdata = await monsterFormModel.create(req.body);
    res.json(monsterdata);
  } catch (error) {
    console.error("Monster order error:", error);
    res.status(500).json("Error registering user");
  }
};
