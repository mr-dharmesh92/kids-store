import mongoose from "mongoose";

const brandSchema = new mongoose.Schema(
  {
    brandId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    description: { type: String, default: "", maxlength: 500 },
    logoUrl: { type: String, default: "" },
    logoPublicId: { type: String, default: "" },
    isHouseBrand: { type: Boolean, default: false },
    active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Brand = mongoose.model("Brand", brandSchema);
