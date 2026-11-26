import mongoose from "mongoose";
import { env } from "../env.js";

export async function connectDatabase() {
  const mongoUrl = process.env.MONGODB_URI;

  if (!mongoUrl) {
    throw new Error("MONGODB_URI is not defined in enviroment variables");
  }
  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log("MongoDB connected successful");
    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB connection failed", error.message);
  }
}
