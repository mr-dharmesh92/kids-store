import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateResetToken, hashToken } from "../utils/crypto.js";
import { sendEmail } from "../config/mailer.js";
import { env } from "../config/env.js";
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  signAuthToken,
} from "../middleware/auth.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone = "" } = req.validatedBody;
  const normalizedEmail = email.toLowerCase().trim();

  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    return res.status(409).json({ error: "An account with this email already exists." });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    passwordHash,
    role: "customer",
  });

  const token = signAuthToken(user);
  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

  const emailResult = await sendEmail({
    to: user.email,
    subject: "Welcome to KidsNest",
    text: `Hi ${user.name}, welcome to KidsNest! Your account has been created.`,
    html: `<p>Hi ${user.name},</p><p>Welcome to <strong>KidsNest</strong>! Your account is ready.</p>`,
  });

  return res.status(201).json({
    user: user.toSafeJSON(),
    emailSent: emailResult.sent,
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.validatedBody;
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
    "+passwordHash"
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password." });
  }
  if (!user.isActive) {
    return res.status(403).json({ error: "Your account has been disabled. Contact support." });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  const token = signAuthToken(user);
  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

  return res.json({ user: user.toSafeJSON() });
});

export const logout = asyncHandler(async (_req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, {
    ...getAuthCookieOptions(),
    maxAge: 0,
  });
  return res.json({ message: "Logged out." });
});

export const getMe = asyncHandler(async (req, res) => {
  return res.json({ user: req.user.toSafeJSON() });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone } = req.validatedBody;
  if (name !== undefined) req.user.name = name.trim();
  if (phone !== undefined) req.user.phone = phone.trim();
  await req.user.save();
  return res.json({ user: req.user.toSafeJSON() });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.validatedBody;
  const user = await User.findById(req.user._id).select("+passwordHash");
  const valid = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!valid) {
    return res.status(400).json({ error: "Current password is incorrect." });
  }
  user.passwordHash = await bcrypt.hash(newPassword, 12);
  await user.save();
  return res.json({ message: "Password updated successfully." });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.validatedBody;
  const user = await User.findOne({ email: email.toLowerCase().trim() });

  // Generic response prevents account enumeration
  if (!user || !user.isActive) {
    return res.json({
      message: "If an account exists with this email, a reset link will be sent.",
      emailSent: false,
    });
  }

  const { raw, hash } = generateResetToken();
  user.passwordResetTokenHash = hash;
  user.passwordResetExpiresAt = new Date(Date.now() + 60 * 60 * 1000);
  await user.save();

  const origin = env.clientUrls[0] || "http://localhost:5173";
  const resetUrl = `${origin}/reset-password?token=${raw}`;

  const emailResult = await sendEmail({
    to: user.email,
    subject: "Reset your KidsNest password",
    text: `Reset your password (valid for 1 hour): ${resetUrl}`,
    html: `<p>Hi ${user.name},</p><p>Click below to reset your password (expires in 1 hour):</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
  });

  return res.json({
    message: emailResult.sent
      ? "Password reset instructions have been sent to your email."
      : "Reset token created, but email delivery failed or SMTP is not configured.",
    emailSent: emailResult.sent,
    ...(env.isProd ? {} : { devNote: emailResult.sent ? undefined : "Configure SMTP in server/.env to deliver emails." }),
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.validatedBody;
  const tokenHash = hashToken(token);

  const user = await User.findOne({
    passwordResetTokenHash: tokenHash,
    passwordResetExpiresAt: { $gt: new Date() },
  }).select("+passwordResetTokenHash +passwordResetExpiresAt");

  if (!user) {
    return res.status(400).json({ error: "Reset token is invalid or has expired." });
  }

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  user.passwordResetTokenHash = null;
  user.passwordResetExpiresAt = null;
  await user.save();

  return res.json({ message: "Password has been reset. Please log in." });
});
