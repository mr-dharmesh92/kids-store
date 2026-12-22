import fs from "node:fs";
import path from "node:path";
import { products } from "../src/data/products.js";
import { getSubcategoryInfo } from "../src/data/categoryTree.js";

const PUBLIC_DIR = path.resolve("public");
const seenImages = new Map();
const errors = [];

for (const product of products) {
  const relPath = product.image.replace(/^\/+/, "");
  const fullPath = path.join(PUBLIC_DIR, relPath);

  if (!fs.existsSync(fullPath)) {
    errors.push(`MISSING FILE: ${product.id} (${product.title}) -> ${product.image}`);
  } else {
    const stat = fs.statSync(fullPath);
    if (stat.size < 1024) {
      errors.push(`TINY/CORRUPT FILE: ${product.id} -> ${product.image} (${stat.size} bytes)`);
    }
  }

  if (seenImages.has(product.image)) {
    errors.push(
      `DUPLICATE IMAGE: ${product.id} shares ${product.image} with ${seenImages.get(product.image)}`
    );
  } else {
    seenImages.set(product.image, product.id);
  }

  if (!getSubcategoryInfo(product.categorySlug, product.subcategorySlug)) {
    errors.push(
      `INVALID CATEGORY TREE REF: ${product.id} -> ${product.categorySlug}/${product.subcategorySlug}`
    );
  }

  if (!product.images?.[0]?.alt || product.images[0].alt.length < 15) {
    errors.push(`WEAK ALT TEXT: ${product.id}`);
  }

  if (!product.image.startsWith("/images/products/")) {
    errors.push(`UNORGANIZED PATH: ${product.id} -> ${product.image}`);
  }
}

const byCat = products.reduce((acc, p) => {
  acc[`${p.categorySlug}/${p.subcategorySlug}`] =
    (acc[`${p.categorySlug}/${p.subcategorySlug}`] || 0) + 1;
  return acc;
}, {});

console.log("=== KidsNest Image Validation Report ===");
console.log("Total products checked:", products.length);
console.log("Unique organized images:", seenImages.size);
console.log("Errors found:", errors.length);
console.log("By category/subcategory:", byCat);

if (errors.length > 0) {
  console.error("\nERRORS:");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}
