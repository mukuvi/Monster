import mongoose, { mongo } from "mongoose";

const registerSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

export const registerModel = mongoose.model("Register", registerSchema);
