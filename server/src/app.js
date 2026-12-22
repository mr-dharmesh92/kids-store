import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import { apiLimiter } from "./middleware/rateLimit.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import apiRouter from "./routes/index.js";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);
  app.use(helmet());

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) return callback(null, true);
        if (env.clientUrls.includes(origin)) return callback(null, true);
        return callback(new Error(`CORS blocked for origin: ${origin}`));
      },
      credentials: true,
    })
  );

  app.use(cookieParser(env.cookieSecret || undefined));

  // Capture raw body for Razorpay webhook signature verification
  app.use(
    express.json({
      limit: "2mb",
      verify: (req, _res, buf) => {
        if (req.originalUrl?.includes("/payments/razorpay/webhook")) {
          req.rawBody = buf.toString("utf8");
        }
      },
    })
  );

  app.use(express.urlencoded({ extended: true, limit: "1mb" }));

  // Mount canonical /api/v1 AND alias /api so both /api/v1/auth/login and /api/auth/login work
  app.use("/api/v1", apiLimiter, apiRouter);
  app.use("/api", apiLimiter, apiRouter);

  app.get("/", (_req, res) => {
    res.json({
      service: "KidsNest REST API",
      version: "1.0.0",
      health: "/api/v1/health",
    });
  });

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
