import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, default: "" },
    alt: { type: String, default: "" },
    isFlatLay: { type: Boolean, default: false },
  },
  { _id: false }
);

const variantSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, trim: true, uppercase: true },
    barcode: { type: String, trim: true, default: "" },
    ageSize: { type: String, required: true, trim: true },
    color: { type: String, required: true, trim: true },
    colorHex: { type: String, default: "#30205F" },
    mrp: { type: Number, required: true, min: 0 },
    sellingPrice: { type: Number, required: true, min: 0 },
    // NEVER returned to public customer endpoints!
    costPrice: { type: Number, default: null, min: 0, select: false },
    stock: { type: Number, required: true, min: 0, default: 0 },
    lowStockLimit: { type: Number, min: 0, default: 3 },
    isActive: { type: Boolean, default: true },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    // Preserves frontend stable IDs (e.g., "kn-001" .. "kn-026")
    id: { type: String, required: true, unique: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    brand: { type: String, required: true, trim: true },
    brandSlug: { type: String, required: true, lowercase: true, trim: true, index: true },
    category: { type: String, required: true, trim: true, index: true },
    categorySlug: { type: String, required: true, lowercase: true, trim: true, index: true },
    subcategory: { type: String, default: "" },
    subcategorySlug: { type: String, lowercase: true, trim: true, default: "", index: true },
    gender: {
      type: String,
      enum: ["boys", "girls", "unisex"],
      default: "unisex",
      index: true,
    },
    age: { type: String, required: true, trim: true, index: true },
    fabric: { type: String, default: "" },
    description: { type: String, default: "" },
    originalPrice: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0, index: true },
    gstRate: { type: Number, min: 0, max: 28, default: null },
    hsnCode: { type: String, default: "" },
    requiresProductOnlyPhoto: { type: Boolean, default: false },
    badge: { type: String, default: "" },
    rating: { type: Number, default: null, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    isFeatured: { type: Boolean, default: false, index: true },
    isCategoryHighlight: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true, index: true },
    image: { type: String, required: true },
    images: { type: [imageSchema], default: [] },
    variants: { type: [variantSchema], default: [] },
    totalStock: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

productSchema.index({ title: "text", category: "text", subcategory: "text", brand: "text" });
productSchema.index({ "variants.sku": 1 }, { unique: true, sparse: true });

productSchema.pre("save", function recomputeTotals(next) {
  if (Array.isArray(this.variants) && this.variants.length > 0) {
    this.totalStock = this.variants.reduce(
      (sum, v) => sum + (v.isActive !== false ? Math.max(v.stock || 0, 0) : 0),
      0
    );
  }
  next();
});

export const Product = mongoose.model("Product", productSchema);
