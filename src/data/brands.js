// Editable brand registry (synced with MongoDB Brands collection in Phase 4/5)
// No fake partner brands: only active store brand is listed until you add real brands in Admin.

export const brandsData = [
  {
    id: "brand-kidsnest",
    slug: "kidsnest",
    name: "KidsNest",
    description:
      "KidsNest everyday clothing, winter knits, soft-sole footwear, and baby accessories.",
    active: true,
    isHouseBrand: true,
  },
];

export const activeBrands = brandsData.filter((b) => b.active);

export function getBrandBySlug(slug) {
  return (
    activeBrands.find((b) => b.slug === String(slug).toLowerCase()) || null
  );
}
