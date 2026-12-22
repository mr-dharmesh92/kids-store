import { Newsletter } from "../models/Newsletter.js";
import { ContactInquiry } from "../models/ContactInquiry.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const subscribeNewsletter = asyncHandler(async (req, res) => {
  const { email, consent = true } = req.validatedBody;
  if (!consent) {
    return res.status(400).json({ error: "Consent is required to subscribe." });
  }

  const normalized = email.toLowerCase().trim();
  const subscriber = await Newsletter.findOneAndUpdate(
    { email: normalized },
    {
      $set: {
        consentGiven: true,
        consentedAt: new Date(),
        unsubscribedAt: null,
      },
    },
    { upsert: true, new: true }
  );

  return res.status(201).json({
    subscribed: true,
    email: subscriber.email,
  });
});

export const unsubscribeNewsletter = asyncHandler(async (req, res) => {
  const { email } = req.validatedBody;
  await Newsletter.updateOne(
    { email: email.toLowerCase().trim() },
    { $set: { unsubscribedAt: new Date() } }
  );
  return res.json({ unsubscribed: true });
});

export const submitContactInquiry = asyncHandler(async (req, res) => {
  const { name, email, message } = req.validatedBody;
  const inquiry = await ContactInquiry.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    message: message.trim(),
  });
  return res.status(201).json({
    id: String(inquiry._id),
    message: "Your inquiry has been saved. Our team will respond via email.",
  });
});
