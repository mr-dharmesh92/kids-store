// Editable Category Tree (synced with MongoDB Categories collection in Phase 4/5)
// Innerwear & Swimwear carry requiresProductOnlyPhoto: true — photos must be flat lay or mannequin,
// never worn by children.

export const categoryTree = [
  {
    id: "cat-innerwear",
    slug: "innerwear",
    name: "Innerwear",
    description:
      "Soft everyday innerwear essentials. Product-only (flat-lay or mannequin) photography policy.",
    requiresProductOnlyPhoto: true,
    subcategories: [
      { slug: "underpants", name: "Underpants" },
      { slug: "briefs", name: "Briefs" },
      { slug: "trunks", name: "Trunks" },
      { slug: "bloomers", name: "Bloomers" },
      { slug: "vests", name: "Vests" },
      { slug: "slips", name: "Slips" },
      { slug: "camisoles", name: "Camisoles" },
      { slug: "thermals", name: "Thermals" },
    ],
  },
  {
    id: "cat-baby",
    slug: "baby",
    name: "Baby",
    description:
      "Gentle essentials for newborns and infants aged 0–12 months.",
    requiresProductOnlyPhoto: false,
    subcategories: [
      { slug: "nappies", name: "Nappies" },
      { slug: "diapers", name: "Diapers" },
      { slug: "rompers", name: "Rompers" },
      { slug: "bodysuits", name: "Bodysuits" },
      { slug: "sleepsuits", name: "Sleepsuits" },
      { slug: "swaddles", name: "Swaddles" },
      { slug: "bibs", name: "Bibs" },
      { slug: "mittens", name: "Mittens" },
      { slug: "booties", name: "Booties" },
      { slug: "caps", name: "Caps" },
    ],
  },
  {
    id: "cat-boys",
    slug: "boys",
    name: "Boys",
    description: "Smart, sporty, and comfortable styles designed for boys.",
    requiresProductOnlyPhoto: false,
    subcategories: [
      { slug: "t-shirts", name: "T-Shirts" },
      { slug: "shirts", name: "Shirts" },
      { slug: "jeans", name: "Jeans" },
      { slug: "trousers", name: "Trousers" },
      { slug: "shorts", name: "Shorts" },
      { slug: "ethnic-wear", name: "Ethnic Wear" },
    ],
  },
  {
    id: "cat-girls",
    slug: "girls",
    name: "Girls",
    description: "Playful frocks, cozy layers, and pretty picks for girls.",
    requiresProductOnlyPhoto: false,
    subcategories: [
      { slug: "frocks", name: "Frocks" },
      { slug: "dresses", name: "Dresses" },
      { slug: "tops", name: "Tops" },
      { slug: "skirts", name: "Skirts" },
      { slug: "leggings", name: "Leggings" },
      { slug: "jeans", name: "Jeans" },
      { slug: "ethnic-wear", name: "Ethnic Wear" },
    ],
  },
  {
    id: "cat-seasonal",
    slug: "specialty",
    name: "Sets & Seasonal",
    description:
      "Outfit sets, nightwear, winter wear, school wear, swimwear, and rainwear.",
    requiresProductOnlyPhoto: false,
    subcategories: [
      { slug: "sets", name: "Sets" },
      { slug: "nightwear", name: "Nightwear" },
      { slug: "winter-wear", name: "Winter Wear" },
      { slug: "school-wear", name: "School Wear" },
      {
        slug: "swimwear",
        name: "Swimwear",
        requiresProductOnlyPhoto: true,
      },
      { slug: "rainwear", name: "Rainwear" },
    ],
  },
  {
    id: "cat-footwear-accessories",
    slug: "footwear-accessories",
    name: "Footwear & Accessories",
    description: "Soft-sole shoes, socks, sandals, and everyday accessories.",
    requiresProductOnlyPhoto: false,
    subcategories: [
      { slug: "socks", name: "Socks" },
      { slug: "shoes", name: "Shoes" },
      { slug: "sandals", name: "Sandals" },
      { slug: "accessories", name: "Accessories" },
    ],
  },
];

export const PHOTO_POLICY_NOTICE =
  "Photo policy: All innerwear and swimwear listings must use product-only (flat-lay or mannequin) images — never worn by children.";

export function getCategoryBySlug(slug) {
  const normalized = String(slug || "").toLowerCase();
  return categoryTree.find((c) => c.slug === normalized) || null;
}

export function getSubcategoryInfo(categorySlug, subSlug) {
  const cat = getCategoryBySlug(categorySlug);
  if (!cat) return null;
  const sub = cat.subcategories.find(
    (s) => s.slug === String(subSlug || "").toLowerCase()
  );
  if (!sub) return null;
  return {
    category: cat,
    subcategory: sub,
    requiresProductOnlyPhoto: Boolean(
      cat.requiresProductOnlyPhoto || sub.requiresProductOnlyPhoto
    ),
  };
}

export function requiresProductOnlyPhoto(categorySlug, subSlug) {
  if (categorySlug === "innerwear" || subSlug === "swimwear") return true;
  const info = getSubcategoryInfo(categorySlug, subSlug);
  return Boolean(info?.requiresProductOnlyPhoto);
}
