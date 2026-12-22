import bcrypt from "bcryptjs";
import { connectDB, disconnectDB } from "../config/db.js";
import { env } from "../config/env.js";
import { Brand } from "../models/Brand.js";
import { Category } from "../models/Category.js";
import { Product } from "../models/Product.js";
import { Coupon } from "../models/Coupon.js";
import { User } from "../models/User.js";

// Reuse existing frontend KidsNest data as the canonical seed source!
import { brandsData } from "../../../src/data/brands.js";
import { categoryTree } from "../../../src/data/categoryTree.js";
import { products } from "../../../src/data/products.js";
import { demoCoupons } from "../../../src/data/coupons.js";

async function seed() {
  if (env.isProd && process.env.ALLOW_PROD_SEED !== "true") {
    throw new Error(
      "Refusing to run development seed in production. Set ALLOW_PROD_SEED=true only if intentional."
    );
  }

  await connectDB();

  // 1. Idempotent Brands upsert
  for (const b of brandsData) {
    await Brand.updateOne(
      { slug: b.slug },
      {
        $setOnInsert: {
          brandId: b.id,
          slug: b.slug,
          name: b.name,
          description: b.description,
          isHouseBrand: Boolean(b.isHouseBrand),
          active: b.active !== false,
        },
      },
      { upsert: true }
    );
  }

  // 2. Idempotent Category Tree upsert
  for (let i = 0; i < categoryTree.length; i++) {
    const c = categoryTree[i];
    await Category.updateOne(
      { slug: c.slug },
      {
        $setOnInsert: {
          categoryId: c.id,
          slug: c.slug,
          name: c.name,
          description: c.description,
          requiresProductOnlyPhoto: Boolean(c.requiresProductOnlyPhoto),
          subcategories: c.subcategories.map((s) => ({
            slug: s.slug,
            name: s.name,
            requiresProductOnlyPhoto: Boolean(s.requiresProductOnlyPhoto),
            active: true,
          })),
          sortOrder: i,
          active: true,
        },
      },
      { upsert: true }
    );
  }

  // 3. Idempotent Products upsert (ZERO duplicates on repeated runs)
  let inserted = 0;
  for (const p of products) {
    const res = await Product.updateOne(
      { id: p.id },
      {
        $setOnInsert: {
          id: p.id,
          slug: p.slug,
          title: p.title,
          brand: p.brand,
          brandSlug: p.brandSlug,
          category: p.category,
          categorySlug: p.categorySlug,
          subcategory: p.subcategory,
          subcategorySlug: p.subcategorySlug,
          gender: p.gender,
          age: p.age,
          fabric: p.fabric,
          description: p.description,
          originalPrice: p.originalPrice,
          price: p.price,
          gstRate: p.gstRate,
          hsnCode: p.hsnCode || "",
          requiresProductOnlyPhoto: Boolean(p.requiresProductOnlyPhoto),
          badge: p.badge || "",
          rating: null,
          reviewCount: 0,
          isFeatured: Boolean(p.isFeatured),
          isCategoryHighlight: Boolean(p.isCategoryHighlight),
          isActive: true,
          image: p.image,
          images: p.images.map((img) => ({
            url: img.url,
            alt: img.alt || p.title,
            isFlatLay: Boolean(img.isFlatLay),
          })),
          variants: p.variants.map((v) => ({
            sku: v.sku,
            barcode: v.barcode,
            ageSize: v.ageSize,
            color: v.color,
            colorHex: v.colorHex,
            mrp: v.mrp,
            sellingPrice: v.sellingPrice,
            costPrice: null, // Admin enters actual cost price securely
            stock: v.stock,
            lowStockLimit: v.lowStockLimit ?? 3,
            isActive: true,
          })),
          totalStock: p.totalStock,
        },
      },
      { upsert: true }
    );
    if (res.upsertedCount > 0) inserted++;
  }

  // 4. Idempotent Coupons upsert
  for (const c of demoCoupons) {
    await Coupon.updateOne(
      { code: c.code },
      {
        $setOnInsert: {
          code: c.code,
          type: c.type,
          value: c.value,
          minOrder: c.minOrder,
          maxDiscount: c.maxDiscount,
          description: c.description,
          active: c.active,
        },
      },
      { upsert: true }
    );
  }

  // 5. Optional Seed Admin Account (only when SEED_ADMIN_EMAIL & strong password set)
  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (
    adminEmail &&
    adminPassword &&
    !adminPassword.includes("replace_with") &&
    adminPassword.length >= 10
  ) {
    const existing = await User.findOne({ email: adminEmail.toLowerCase() });
    if (!existing) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await User.create({
        name: "KidsNest Admin",
        email: adminEmail.toLowerCase(),
        passwordHash,
        role: "admin",
      });
      console.log(`[seed] Admin account created: ${adminEmail}`);
    } else {
      console.log(`[seed] Admin account already exists: ${adminEmail}`);
    }
  } else {
    console.log(
      "[seed] Skipping admin user (set SEED_ADMIN_EMAIL and 10+ char SEED_ADMIN_PASSWORD in server/.env)."
    );
  }

  console.log(
    `[seed] Complete — brands: ${brandsData.length}, categories: ${categoryTree.length}, new products inserted: ${inserted}/${products.length}, coupons: ${demoCoupons.length}`
  );
  await disconnectDB();
}

seed().catch((err) => {
  console.error("[seed] Failed:", err);
  process.exit(1);
});
