import mongoose from "mongoose";
import { env } from "./env.js";

// Cache connection across warm serverless invocations (Vercel)
const globalCache = globalThis.__kidsnestMongoose || {
  conn: null,
  promise: null,
};
globalThis.__kidsnestMongoose = globalCache;

export async function connectDB() {
  if (!env.mongoUri) {
    throw new Error(
      "MONGODB_URI is not configured. Set MONGODB_URI in server/.env (local) or Vercel Environment Variables (production)."
    );
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (globalCache.promise) {
    globalCache.conn = await globalCache.promise;
    return globalCache.conn;
  }

  mongoose.set("strictQuery", true);

  globalCache.promise = mongoose
    .connect(env.mongoUri, {
      serverSelectionTimeoutMS: 8000,
      bufferCommands: false,
    })
    .then((m) => {
      console.log(
        `[db] Connected to MongoDB (${m.connection.name}) [${env.nodeEnv}]`
      );
      return m.connection;
    })
    .catch((err) => {
      globalCache.promise = null;
      throw err;
    });

  globalCache.conn = await globalCache.promise;
  return globalCache.conn;
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    globalCache.conn = null;
    globalCache.promise = null;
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
