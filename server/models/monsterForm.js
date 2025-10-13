import mongoose from "mongoose";

const monsterFormSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    category: String,
    description: String,
  },
  { timestamps: true }
);
export const monsterFormModel = mongoose.model(
  "monsterform",
  monsterFormSchema
);
