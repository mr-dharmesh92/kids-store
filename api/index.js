import { createApp } from "../server/src/app.js";
import { connectDB } from "../server/src/config/db.js";
import { env } from "../server/src/config/env.js";

const app = createApp();

export default async function handler(req, res) {
  const isHealthCheck = Boolean(req.url?.includes("/health"));

  if (env.mongoUri) {
    try {
      await connectDB();
    } catch (err) {
      console.error("[vercel-api] MongoDB connection error:", err.message);
      if (!isHealthCheck) {
        return res.status(503).json({
          error:
            "Database connection failed. Verify MONGODB_URI and MongoDB Atlas network access in Vercel.",
        });
      }
    }
  }

  return app(req, res);
}
