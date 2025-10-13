import mongoose from "mongoose";

const registerSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,
  },
  { timestamps: true }
);

export const registerModel = mongoose.model("Register", registerSchema);
