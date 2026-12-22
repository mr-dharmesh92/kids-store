import { Product } from "../models/Product.js";
import { Category } from "../models/Category.js";
import { Brand } from "../models/Brand.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// Explicitly excludes costPrice on ALL public projections
const PUBLIC_PRODUCT_SELECT = "-variants.costPrice -__v";

export const listProducts = asyncHandler(async (req, res) => {
  const {
    q,
    category,
    cat,
    sub,
    brand,
    gender,
    age,
    color,
    size,
    minPrice,
    maxPrice,
    inStock,
    featured,
    sort = "default",
    page = "1",
    limit = "24",
  } = req.query;

  const filter = { isActive: true };

  if (q && String(q).trim()) {
    const safe = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(safe, "i");
    filter.$or = [
      { title: regex },
      { category: regex },
      { subcategory: regex },
      { brand: regex },
      { age: regex },
    ];
  }

  if (cat) filter.categorySlug = String(cat).toLowerCase();
  if (sub) filter.subcategorySlug = String(sub).toLowerCase();
  if (category && category !== "All") filter.category = String(category);
  if (brand && brand !== "All") filter.brandSlug = String(brand).toLowerCase();
  if (gender && gender !== "All") filter.gender = String(gender).toLowerCase();
  if (age && age !== "All") filter.age = String(age);
  if (featured === "true") filter.isFeatured = true;
  if (inStock === "1" || inStock === "true") filter.totalStock = { $gt: 0 };

  if (color && color !== "All") {
    filter["variants.color"] = String(color);
  }
  if (size && size !== "All") {
    filter["variants.ageSize"] = String(size);
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};
    if (minPrice !== undefined) filter.price.$gte = Math.max(Number(minPrice) || 0, 0);
    if (maxPrice !== undefined) filter.price.$lte = Math.max(Number(maxPrice) || 0, 0);
  }

  const sortMap = {
    low: { price: 1 },
    high: { price: -1 },
    name: { title: 1 },
    newest: { createdAt: -1 },
    default: { id: 1 },
  };

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 24, 1), 60);
  const skip = (pageNum - 1) * limitNum;

  const [items, total] = await Promise.all([
    Product.find(filter)
      .select(PUBLIC_PRODUCT_SELECT)
      .sort(sortMap[sort] || sortMap.default)
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Product.countDocuments(filter),
  ]);

  return res.json({
    products: items,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
    },
  });
});

export const getProductByIdOrSlug = asyncHandler(async (req, res) => {
  const { idOrSlug } = req.params;
  const product = await Product.findOne({
    $or: [{ id: idOrSlug }, { slug: String(idOrSlug).toLowerCase() }],
    isActive: true,
  })
    .select(PUBLIC_PRODUCT_SELECT)
    .lean();

  if (!product) {
    return res.status(404).json({ error: "Product not found." });
  }

  return res.json({ product });
});

export const getRelatedProducts = asyncHandler(async (req, res) => {
  const { idOrSlug } = req.params;
  const product = await Product.findOne({
    $or: [{ id: idOrSlug }, { slug: String(idOrSlug).toLowerCase() }],
  })
    .select("id categorySlug subcategorySlug gender age")
    .lean();

  if (!product) {
    return res.status(404).json({ error: "Product not found." });
  }

  const related = await Product.find({
    id: { $ne: product.id },
    isActive: true,
    $or: [
      { subcategorySlug: product.subcategorySlug },
      { categorySlug: product.categorySlug },
      { gender: product.gender },
    ],
  })
    .select(PUBLIC_PRODUCT_SELECT)
    .limit(4)
    .lean();

  return res.json({ products: related });
});

export const listCategories = asyncHandler(async (_req, res) => {
  const categories = await Category.find({ active: true })
    .sort({ sortOrder: 1, name: 1 })
    .lean();
  return res.json({ categories });
});

export const listBrands = asyncHandler(async (_req, res) => {
  const brands = await Brand.find({ active: true }).sort({ name: 1 }).lean();
  return res.json({ brands });
});
