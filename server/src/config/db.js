import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDB() {
  if (!env.mongoUri) {
    throw new Error(
      "MONGODB_URI is not configured. Copy server/.env.example to server/.env and set MONGODB_URI."
    );
  }

  mongoose.set("strictQuery", true);

  await mongoose.connect(env.mongoUri, {
    serverSelectionTimeoutMS: 8000,
  });

  console.log(
    `[db] Connected to MongoDB (${mongoose.connection.name}) [${env.nodeEnv}]`
  );
  return mongoose.connection;
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log("[db] MongoDB connection closed.");
  }
}

export function getDbStatus() {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  return {
    state: states[mongoose.connection.readyState] || "unknown",
    ready: mongoose.connection.readyState === 1,
    name: mongoose.connection.name || null,
  };
}
