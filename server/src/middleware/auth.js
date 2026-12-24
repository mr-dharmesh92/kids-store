import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";

export const AUTH_COOKIE_NAME = "kidsnest_token";

const VALID_SAME_SITE = new Set(["lax", "strict", "none"]);

export function getAuthCookieOptions() {
  const configured = VALID_SAME_SITE.has(env.cookieSameSite)
    ? env.cookieSameSite
    : "lax";
  const sameSite = configured === "none" && !env.isProd ? "lax" : configured;

  return {
    httpOnly: true,
    secure: env.isProd,
    sameSite,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  };
}

export function signAuthToken(user) {
  if (!env.jwtSecret) {
    throw Object.assign(
      new Error("Server JWT_SECRET is not configured. Check server/.env."),
      { status: 503 }
    );
  }
  return jwt.sign(
    { sub: String(user._id), role: user.role },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[AUTH_COOKIE_NAME];
    if (!token) {
      return res.status(401).json({ error: "Authentication required." });
    }

    if (!env.jwtSecret) {
      return res.status(503).json({ error: "Server JWT_SECRET is not configured." });
    }

    const payload = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(payload.sub);
    if (!user) {
      return res.status(401).json({ error: "Account not found." });
    }
    if (!user.isActive) {
      return res.status(403).json({ error: "Your account has been disabled." });
    }

    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired session." });
  }
}

export async function optionalAuth(req, _res, next) {
  try {
    const token = req.cookies?.[AUTH_COOKIE_NAME];
    if (token) {
      const payload = jwt.verify(token, env.jwtSecret);
      const user = await User.findById(payload.sub);
      if (user && user.isActive) req.user = user;
    }
  } catch {
    // Ignore invalid optional cookie
  }
  return next();
}

export function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: "Authentication required." });
  }
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access required." });
  }
  return next();
}
