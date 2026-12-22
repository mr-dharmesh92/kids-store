import nodemailer from "nodemailer";
import { env } from "./env.js";

export function isEmailConfigured() {
  const { host, user, password } = env.smtp;
  return Boolean(
    host &&
      user &&
      password &&
      !host.includes("example.com") &&
      !user.startsWith("your_")
  );
}

let transporter = null;

function getTransporter() {
  if (!isEmailConfigured()) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.password,
      },
    });
  }
  return transporter;
}

/**
 * Sends an email via configured SMTP provider.
 * NEVER claims delivery succeeded when unconfigured or when sending fails.
 */
export async function sendEmail({ to, subject, html, text }) {
  const client = getTransporter();
  if (!client) {
    console.warn(`[email] Skipped (SMTP not configured): ${subject} -> ${to}`);
    return { sent: false, reason: "SMTP_NOT_CONFIGURED" };
  }

  try {
    const info = await client.sendMail({
      from: env.smtp.from,
      to,
      subject,
      text,
      html,
    });
    return { sent: true, messageId: info.messageId };
  } catch (err) {
    console.error(`[email] Delivery failed for ${to}:`, err.message);
    return { sent: false, reason: "SEND_FAILED", error: err.message };
  }
}
