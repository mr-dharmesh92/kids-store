import { env } from "../config/env.js";

export function notFoundHandler(req, res) {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err?.code === 11000) {
    const fields = Object.keys(err.keyPattern || {});
    return res.status(409).json({
      error: `Duplicate value for ${fields.join(", ") || "unique field"}.`,
    });
  }

  if (err?.name === "ValidationError") {
    return res.status(400).json({
      error: Object.values(err.errors)
        .map((e) => e.message)
        .join(", "),
    });
  }

  if (err?.name === "CastError") {
    return res.status(400).json({ error: "Invalid identifier format." });
  }

  if (err?.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ error: "Image must be 4 MB or smaller." });
  }

  const status = err?.status || err?.statusCode || 500;
  if (status >= 500) {
    console.error("[server error]", err);
  }

  return res.status(status).json({
    error:
      status >= 500 && env.isProd
        ? "Internal server error."
        : err?.message || "Something went wrong.",
  });
}
