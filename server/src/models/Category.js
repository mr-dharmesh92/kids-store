import mongoose from "mongoose";

const subcategorySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    requiresProductOnlyPhoto: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
  },
  { _id: false }
);

const categorySchema = new mongoose.Schema(
  {
    categoryId: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    imagePublicId: { type: String, default: "" },
    requiresProductOnlyPhoto: { type: Boolean, default: false },
    subcategories: { type: [subcategorySchema], default: [] },
    sortOrder: { type: Number, default: 0 },
    active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Category = mongoose.model("Category", categorySchema);
