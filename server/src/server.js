import { createApp } from "./app.js";
import { connectDB, disconnectDB } from "./config/db.js";
import { env, validateRequiredEnv } from "./config/env.js";

async function startServer() {
  const missing = validateRequiredEnv();
  if (missing.length > 0) {
    console.warn(
      `[startup] Missing env vars: ${missing.join(", ")}. Copy server/.env.example to server/.env and fill them in.`
    );
    if (env.isProd) {
      process.exit(1);
    }
  }

  if (env.mongoUri) {
    try {
      await connectDB();
    } catch (err) {
      console.error("[startup] MongoDB connection failed:", err.message);
      if (env.isProd) process.exit(1);
    }
  }

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(
      `[server] KidsNest API listening on http://localhost:${env.port} (${env.nodeEnv})`
    );
    console.log(`[server] Health check: http://localhost:${env.port}/api/v1/health`);
  });

  const shutdown = async (signal) => {
    console.log(`\n[server] Received ${signal}, shutting down gracefully...`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

startServer();
