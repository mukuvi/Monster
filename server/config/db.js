import mongoose from "mongoose";

export const createDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/monster");
    console.log("Database connected ....");
  } catch (error) {
    console.log(error);
  }
};
