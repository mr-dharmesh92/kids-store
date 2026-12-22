import { cloudinary, isCloudinaryConfigured } from "../config/cloudinary.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const uploadImage = asyncHandler(async (req, res) => {
  if (!isCloudinaryConfigured()) {
    return res.status(503).json({
      error:
        "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in server/.env.",
    });
  }

  if (!req.file) {
    return res.status(400).json({ error: "Please attach an image file." });
  }

  const folder = String(req.body?.folder || "kidsnest/products").replace(
    /[^a-zA-Z0-9/_-]/g,
    ""
  );

  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [{ quality: "auto", fetch_format: "webp" }],
      },
      (err, uploadRes) => {
        if (err) reject(err);
        else resolve(uploadRes);
      }
    );
    stream.end(req.file.buffer);
  });

  return res.status(201).json({
    url: result.secure_url,
    publicId: result.public_id,
    width: result.width,
    height: result.height,
  });
});

export const deleteImage = asyncHandler(async (req, res) => {
  if (!isCloudinaryConfigured()) {
    return res.status(503).json({ error: "Cloudinary is not configured." });
  }
  const { publicId } = req.validatedBody;
  const result = await cloudinary.uploader.destroy(publicId);
  return res.json({ result });
});
