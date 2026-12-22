// Single source of truth for KidsNest products (26 unique visually verified items).
// NOTE:
// - Every product name, colour, gender, category, subcategory, alt text, and image path
//   has been visually inspected and matched to the actual photograph on disk.
// - Public client catalog NEVER includes `costPrice` (admin/server-only in Phase 4).
// - `gstRate`, `hsnCode`, `fabric`, and variant `stock` counts are [PLACEHOLDER]
//   values until replaced by real inventory/tax settings in MongoDB.

function buildSlug(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function buildVariants(id, price, originalPrice, specs) {
  return specs.map(([ageSize, color, colorHex, stock, lowStockLimit = 3], idx) => {
    const code = `${id.toUpperCase()}-${String(idx + 1).padStart(2, "0")}`;
    return {
      sku: `KN-${code}-${buildSlug(ageSize).toUpperCase()}`,
      barcode: `8900000${id.replace(/\D/g, "").padStart(3, "0")}${String(idx + 1).padStart(2, "0")}`,
      ageSize,
      color,
      colorHex,
      mrp: originalPrice,
      sellingPrice: price,
      stock, // [PLACEHOLDER] sample stock count until DB inventory is configured
      lowStockLimit,
    };
  });
}

const rawProducts = [
  {
    id: "kn-001",
    title: "Peach & Sage Ribbed Baby Bodysuit",
    alt: "Dusty peach ruffled and sage green ribbed long-sleeve baby bodysuits on hangers",
    category: "Clothing",
    categorySlug: "baby",
    subcategorySlug: "bodysuits",
    subcategory: "Bodysuits",
    gender: "unisex",
    age: "0-6 months",
    price: 499,
    originalPrice: 699,
    badge: "New Arrival",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/baby/peach-sage-baby-bodysuit.webp",
    legacyImages: ["/category-images/1 month baby clothing.webp"],
    variantSpecs: [
      ["0-3M", "Dusty Peach", "#D8A092", 6],
      ["3-6M", "Dusty Peach", "#D8A092", 4],
      ["0-3M", "Sage Green", "#8DA68F", 2],
    ],
  },
  {
    id: "kn-002",
    title: "White Penguin Padded Baby Snowsuit",
    alt: "White padded winter snowsuit with black penguin print and hood worn by a toddler",
    category: "Winter Wear",
    categorySlug: "specialty",
    subcategorySlug: "winter-wear",
    subcategory: "Winter Wear",
    gender: "unisex",
    age: "1-2 years",
    price: 799,
    originalPrice: 999,
    badge: "Winter Pick",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/winter/white-penguin-baby-snowsuit.webp",
    legacyImages: ["/category-images/1years baby jacket.webp"],
    variantSpecs: [
      ["1-2Y", "White & Black", "#F1F2F6", 5],
      ["2-3Y", "White & Black", "#F1F2F6", 0],
    ],
  },
  {
    id: "kn-003",
    title: "Beige Button-Front Baby Cardigan",
    alt: "Soft beige baby cardigan sweater with white ribbed collar, cuffs, and wooden-tone buttons",
    category: "Winter Wear",
    categorySlug: "specialty",
    subcategorySlug: "winter-wear",
    subcategory: "Winter Wear",
    gender: "unisex",
    age: "0-6 months",
    price: 599,
    originalPrice: 799,
    badge: "Warm Pick",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/winter/beige-button-baby-cardigan.webp",
    legacyImages: ["/category-images/5month baby sweaters.webp"],
    variantSpecs: [
      ["3-6M", "Beige & White", "#E3CCB6", 5],
      ["6-12M", "Beige & White", "#E3CCB6", 2],
    ],
  },
  {
    id: "kn-004",
    title: "Grey Bear Soft Baby Slippers",
    alt: "Grey fabric soft-sole baby shoes with orange trim and cute bear face applique",
    category: "Footwear",
    categorySlug: "footwear-accessories",
    subcategorySlug: "shoes",
    subcategory: "Shoes",
    gender: "unisex",
    age: "0-6 months",
    price: 399,
    originalPrice: 599,
    badge: "Soft Sole",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/shoes/grey-bear-baby-slippers.webp",
    legacyImages: ["/category-images/5months baby shoes.webp"],
    variantSpecs: [
      ["3-6M", "Grey & Orange", "#A6AAB0", 6],
      ["6-12M", "Grey & Orange", "#A6AAB0", 4],
    ],
  },
  {
    id: "kn-005",
    title: "Cream Floral Baby Girl Frock",
    alt: "Cream textured cotton long-sleeve baby girl frock with tiny yellow floral print",
    category: "Clothing",
    categorySlug: "girls",
    subcategorySlug: "frocks",
    subcategory: "Frocks",
    gender: "girls",
    age: "6-12 months",
    price: 699,
    originalPrice: 899,
    badge: "New Arrival",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/girls/cream-floral-baby-frock.webp",
    legacyImages: ["/category-images/8months baby girls frock.webp"],
    variantSpecs: [
      ["6-12M", "Ivory Floral", "#F3EFE2", 7],
      ["1-2Y", "Ivory Floral", "#F3EFE2", 4],
    ],
  },
  {
    id: "kn-006",
    title: "Red Gingham Baby Girl Top & Tights",
    alt: "Red and white gingham off-shoulder ruffle top paired with maroon tights for baby girls",
    category: "Clothing",
    categorySlug: "girls",
    subcategorySlug: "tops",
    subcategory: "Tops",
    gender: "girls",
    age: "1-2 years",
    price: 899,
    originalPrice: 1099,
    badge: "Value Set",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/girls/red-gingham-top-tights.webp",
    legacyImages: ["/category-images/baby 1 years clothis.webp"],
    variantSpecs: [
      ["1-2Y", "Red & White", "#B22234", 6],
      ["2-3Y", "Red & White", "#B22234", 3],
    ],
  },
  {
    id: "kn-007",
    title: "Green Ruffled Romper & White Cardigan Set",
    alt: "Flat-lay outfit with forest green ruffled button romper, white knit cardigan, crib shoes, and crown pouch",
    category: "Clothing",
    categorySlug: "specialty",
    subcategorySlug: "sets",
    subcategory: "Sets",
    gender: "girls",
    age: "6-12 months",
    price: 999,
    originalPrice: 1299,
    badge: "Outfit Set",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/sets/green-romper-white-cardigan-set.webp",
    legacyImages: ["/category-images/baby3years shirt and pant.webp"],
    variantSpecs: [
      ["6-12M", "Forest Green & White", "#346B53", 5],
      ["1-2Y", "Forest Green & White", "#346B53", 4],
    ],
  },
  {
    id: "kn-008",
    title: "Blue & Pink Bunny Knit Baby Cap",
    alt: "Sky blue and pink striped ribbed knit baby beanie featuring an embroidered bunny",
    category: "Accessories",
    categorySlug: "baby",
    subcategorySlug: "caps",
    subcategory: "Caps",
    gender: "unisex",
    age: "0-6 months",
    price: 249,
    originalPrice: 349,
    badge: "Everyday",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/accessories/blue-pink-bunny-knit-cap.webp",
    legacyImages: ["/category-images/cap.webp"],
    variantSpecs: [
      ["0-3M", "Sky Blue & Pink", "#65AECB", 10],
      ["3-6M", "Sky Blue & Pink", "#65AECB", 8],
    ],
  },
  {
    id: "kn-009",
    title: "Soft Pink Pom-Pom Knit Baby Cap",
    alt: "Soft pastel pink ribbed knit baby beanie topped with a matching pom-pom",
    category: "Accessories",
    categorySlug: "footwear-accessories",
    subcategorySlug: "accessories",
    subcategory: "Accessories",
    gender: "girls",
    age: "6-12 months",
    price: 299,
    originalPrice: 399,
    badge: "New Arrival",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/accessories/pink-pom-pom-knit-cap.webp",
    legacyImages: ["/category-images/cool cap.webp"],
    variantSpecs: [
      ["6-12M", "Soft Pink", "#EAB8C7", 7],
      ["1-2Y", "Soft Pink", "#EAB8C7", 5],
    ],
  },
  {
    id: "kn-010",
    title: "Pink Embroidered Baby Girl Party Frock",
    alt: "Blush pink and white embroidered tulle party frock with matching lace shrug",
    category: "Clothing",
    categorySlug: "girls",
    subcategorySlug: "frocks",
    subcategory: "Frocks",
    gender: "girls",
    age: "6-12 months",
    price: 699,
    originalPrice: 899,
    badge: "Party Pick",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/girls/pink-embroidered-party-frock.webp",
    legacyImages: ["/category-images/girls 9 months frock.webp"],
    variantSpecs: [
      ["6-12M", "Blush Pink & White", "#F3C5CE", 5],
      ["1-2Y", "Blush Pink & White", "#F3C5CE", 2],
    ],
  },
  {
    id: "kn-011",
    title: "White Satin Lace Baby Girl Frock",
    alt: "Pure white satin long-sleeve baby girl party frock with delicate lace cuff and collar trim",
    category: "Clothing",
    categorySlug: "girls",
    subcategorySlug: "frocks",
    subcategory: "Frocks",
    gender: "girls",
    age: "1-2 years",
    price: 899,
    originalPrice: 1099,
    badge: "Festive",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/girls/white-satin-princess-frock.webp",
    legacyImages: ["/category-images/queen frock 1 years baby.webp"],
    variantSpecs: [
      ["1-2Y", "Pure White", "#F5F6FA", 4],
      ["2-3Y", "Pure White", "#F5F6FA", 3],
    ],
  },
  {
    id: "kn-012",
    title: "Teal Floral Soft-Sole Baby Sneakers",
    alt: "Pair of teal turquoise floral-printed lace-up soft-sole baby sneakers",
    category: "Footwear",
    categorySlug: "footwear-accessories",
    subcategorySlug: "shoes",
    subcategory: "Shoes",
    gender: "unisex",
    age: "6-12 months",
    price: 449,
    originalPrice: 649,
    badge: "Soft Sole",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/shoes/teal-floral-baby-sneakers.webp",
    legacyImages: ["/category-images/shoes 6 months baby.webp"],
    variantSpecs: [
      ["6-12M", "Teal Floral", "#1D9AA5", 5],
      ["1-2Y", "Teal Floral", "#1D9AA5", 4],
    ],
  },
  {
    id: "kn-013",
    title: "White Knit I Love Mum & Dad Baby Socks",
    alt: "White plush-cuff knitted baby socks embroidered with red heart I love mum and I love dad text",
    category: "Accessories",
    categorySlug: "footwear-accessories",
    subcategorySlug: "socks",
    subcategory: "Socks",
    gender: "unisex",
    age: "0-6 months",
    price: 399,
    originalPrice: 549,
    badge: "Cozy",
    isCategoryHighlight: true,
    isFeatured: false,
    image: "/images/products/accessories/white-knit-baby-socks.webp",
    legacyImages: ["/category-images/shoks 3months baby.webp"],
    variantSpecs: [
      ["0-3M", "White", "#F3F2EE", 8],
      ["3-6M", "White", "#F3F2EE", 6],
    ],
  },
  {
    id: "kn-014",
    title: "Beige Striped Bear T-Shirt & Shorts Set",
    alt: "Beige and white striped short-sleeve baby t-shirt with bear ears and matching drawstring shorts",
    category: "Clothing",
    categorySlug: "specialty",
    subcategorySlug: "sets",
    subcategory: "Sets",
    gender: "unisex",
    age: "0-6 months",
    price: 499,
    originalPrice: 699,
    badge: "Trending",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/sets/beige-striped-bear-tee-shorts-set.webp",
    legacyImages: ["/nextimages/4 months baby clothes.webp"],
    variantSpecs: [
      ["3-6M", "Beige & White", "#DFC4B2", 6],
      ["6-12M", "Beige & White", "#DFC4B2", 3],
    ],
  },
  {
    id: "kn-015",
    title: "Olive Gold Floral Puff-Sleeve Frock",
    alt: "Olive green and gold floral brocade puff-sleeve party frock worn by a young girl",
    category: "Clothing",
    categorySlug: "girls",
    subcategorySlug: "frocks",
    subcategory: "Frocks",
    gender: "girls",
    age: "1-2 years",
    price: 699,
    originalPrice: 899,
    badge: "Popular",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/girls/olive-gold-floral-puff-frock.webp",
    legacyImages: ["/nextimages/frock 1 years girl.webp"],
    variantSpecs: [
      ["1-2Y", "Olive Gold Floral", "#8C7D53", 5],
      ["2-3Y", "Olive Gold Floral", "#8C7D53", 2],
    ],
  },
  {
    id: "kn-016",
    title: "Black Polka Dot Girls Bubble Frock",
    alt: "Black and white polka dot sleeveless bubble-hem girls dress with red rosette detail",
    category: "Clothing",
    categorySlug: "girls",
    subcategorySlug: "frocks",
    subcategory: "Frocks",
    gender: "girls",
    age: "2-4 years",
    price: 799,
    originalPrice: 999,
    badge: "Popular",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/girls/black-polka-dot-bubble-frock.webp",
    legacyImages: ["/nextimages/frock 3 years girl.webp"],
    variantSpecs: [
      ["2-3Y", "Black & White", "#24262E", 6],
      ["3-4Y", "Black & White", "#24262E", 4],
    ],
  },
  {
    id: "kn-017",
    title: "Blush Pink Floral Girls Bomber Jacket",
    alt: "Blush pink zip-up padded bomber jacket with delicate botanical floral print",
    category: "Winter Wear",
    categorySlug: "specialty",
    subcategorySlug: "winter-wear",
    subcategory: "Winter Wear",
    gender: "girls",
    age: "1-2 years",
    price: 899,
    originalPrice: 1199,
    badge: "Winter Pick",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/winter/blush-pink-floral-bomber-jacket.webp",
    legacyImages: ["/nextimages/jacket 1 years girl.webp"],
    variantSpecs: [
      ["1-2Y", "Blush Pink", "#F2D4D7", 4],
      ["2-3Y", "Blush Pink", "#F2D4D7", 2],
    ],
  },
  {
    id: "kn-018",
    title: "Teal Blue Hooded Puffer Jacket",
    alt: "Teal blue quilted hooded zip-up winter puffer jacket for toddlers",
    category: "Winter Wear",
    categorySlug: "specialty",
    subcategorySlug: "winter-wear",
    subcategory: "Winter Wear",
    gender: "unisex",
    age: "2-4 years",
    price: 999,
    originalPrice: 1299,
    badge: "Winter Pick",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/winter/teal-hooded-puffer-jacket.webp",
    legacyImages: ["/nextimages/jacket 3 years baby.webp"],
    variantSpecs: [
      ["2-3Y", "Teal Blue", "#2C7894", 5],
      ["3-4Y", "Teal Blue", "#2C7894", 3],
    ],
  },
  {
    id: "kn-019",
    title: "White T-Shirt & Light Blue Jeans Set",
    alt: "Plain white short-sleeve baby bodysuit tee paired with cuffed light blue elastic-waist denim jeans",
    category: "Clothing",
    categorySlug: "boys",
    subcategorySlug: "jeans",
    subcategory: "Jeans",
    gender: "boys",
    age: "0-6 months",
    price: 649,
    originalPrice: 849,
    badge: "Trending",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/boys/white-tee-light-blue-jeans-set.webp",
    legacyImages: [
      "/nextimages/jeans and shorts t shirt 6 months boy.webp",
      "/nextimages/jeans and shorts t shirt 6 months baby.png",
    ],
    variantSpecs: [
      ["3-6M", "White & Light Blue", "#9BB6CF", 5],
      ["6-12M", "White & Light Blue", "#9BB6CF", 4],
    ],
  },
  {
    id: "kn-020",
    title: "Cream Ribbed Sweater & Blue Jeans Set",
    alt: "Cream ribbed crewneck knit sweater with dark blue cuffed jeans on a baby boy",
    category: "Winter Wear",
    categorySlug: "boys",
    subcategorySlug: "jeans",
    subcategory: "Jeans",
    gender: "boys",
    age: "6-12 months",
    price: 749,
    originalPrice: 949,
    badge: "Warm Pick",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/boys/cream-sweater-blue-jeans-set.webp",
    legacyImages: ["/nextimages/jeans and sweater 8 months boy.webp"],
    variantSpecs: [
      ["6-12M", "Cream & Blue", "#E9DFCE", 6],
      ["1-2Y", "Cream & Blue", "#E9DFCE", 2],
    ],
  },
  {
    id: "kn-021",
    title: "Navy Blue Polo Shirt & Shorts Set",
    alt: "Deep navy blue collared short-sleeve cotton polo shirt paired with matching drawstring shorts",
    category: "Clothing",
    categorySlug: "boys",
    subcategorySlug: "shorts",
    subcategory: "Shorts",
    gender: "boys",
    age: "2-4 years",
    price: 799,
    originalPrice: 999,
    badge: "Popular",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/boys/navy-polo-shorts-set.webp",
    legacyImages: ["/nextimages/shirt and pant 2 years boy.webp"],
    variantSpecs: [
      ["2-3Y", "Navy Blue", "#20233A", 5],
      ["3-4Y", "Navy Blue", "#20233A", 4],
    ],
  },
  {
    id: "kn-022",
    title: "Peach Cotton Baby Shorts",
    alt: "Soft pastel peach pull-on cotton baby shorts with elastic waist and cuffed hem",
    category: "Clothing",
    categorySlug: "specialty",
    subcategorySlug: "sets",
    subcategory: "Sets",
    gender: "unisex",
    age: "6-12 months",
    price: 449,
    originalPrice: 599,
    badge: "Comfort Fit",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/sets/peach-cotton-baby-shorts.webp",
    legacyImages: ["/nextimages/shorts 8 months baby.webp"],
    variantSpecs: [
      ["6-12M", "Peach", "#F7C59A", 8],
      ["1-2Y", "Peach", "#F7C59A", 5],
    ],
  },
  {
    id: "kn-023",
    title: "Blush Cream Drawstring Baby Shorts",
    alt: "Light blush cream woven baby shorts with front drawstring waist tie and pocket detail",
    category: "Clothing",
    categorySlug: "specialty",
    subcategorySlug: "sets",
    subcategory: "Sets",
    gender: "unisex",
    age: "6-12 months",
    price: 549,
    originalPrice: 699,
    badge: "Everyday",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/sets/blush-cream-drawstring-shorts.webp",
    legacyImages: ["/nextimages/shorts pant 10 months baby.webp"],
    variantSpecs: [
      ["6-12M", "Blush Cream", "#EEDFD4", 6],
      ["1-2Y", "Blush Cream", "#EEDFD4", 3],
    ],
  },
  {
    id: "kn-024",
    title: "Green Color-Block Zip Hoodie",
    alt: "Mint and forest green color-block zip-up hooded sweatshirt with kangaroo pocket",
    category: "Winter Wear",
    categorySlug: "specialty",
    subcategorySlug: "winter-wear",
    subcategory: "Winter Wear",
    gender: "unisex",
    age: "2-4 years",
    price: 899,
    originalPrice: 1199,
    badge: "Cozy Layer",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/winter/green-color-block-zip-hoodie.webp",
    legacyImages: ["/nextimages/sweater 2 years baby.webp"],
    variantSpecs: [
      ["2-3Y", "Green", "#2B8E64", 4],
      ["3-4Y", "Green", "#2B8E64", 2],
    ],
  },
  {
    id: "kn-025",
    title: "Orange Striped T-Shirt & White Shorts Set",
    alt: "Orange and white fine-striped short-sleeve baby t-shirt paired with crisp white shorts",
    category: "Clothing",
    categorySlug: "specialty",
    subcategorySlug: "sets",
    subcategory: "Sets",
    gender: "unisex",
    age: "6-12 months",
    price: 649,
    originalPrice: 849,
    badge: "Trending",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/sets/orange-striped-tee-white-shorts-set.webp",
    legacyImages: ["/nextimages/t shirt and pant 9 months baby.webp"],
    variantSpecs: [
      ["6-12M", "Orange & White", "#EC9D72", 5],
      ["1-2Y", "Orange & White", "#EC9D72", 4],
    ],
  },
  {
    id: "kn-026",
    title: "Khaki Beige Drawstring Jogger Trousers",
    alt: "Khaki beige cuffed cotton jogger trousers with white drawstring waist and front pockets",
    category: "Clothing",
    categorySlug: "boys",
    subcategorySlug: "trousers",
    subcategory: "Trousers",
    gender: "boys",
    age: "2-4 years",
    price: 599,
    originalPrice: 799,
    badge: "Everyday",
    isCategoryHighlight: false,
    isFeatured: true,
    image: "/images/products/boys/khaki-beige-jogger-trousers.webp",
    legacyImages: ["/nextimages/touser 2 years boby.webp"],
    variantSpecs: [
      ["2-3Y", "Khaki Beige", "#B29D89", 7],
      ["3-4Y", "Khaki Beige", "#B29D89", 4],
    ],
  },
];

export const products = rawProducts.map((p) => {
  const variants = buildVariants(p.id, p.price, p.originalPrice, p.variantSpecs);
  const totalStock = variants.reduce((sum, v) => sum + v.stock, 0);

  return {
    id: p.id,
    slug: `${p.id}-${buildSlug(p.title)}`,
    name: p.title,
    title: p.title,
    brand: "KidsNest",
    brandSlug: "kidsnest",
    category: p.category,
    categorySlug: p.categorySlug,
    subcategory: p.subcategory,
    subcategorySlug: p.subcategorySlug,
    gender: p.gender,
    age: p.age,
    fabric: "[PLACEHOLDER] Add verified fabric & wash care details",
    description: "",
    mrp: p.originalPrice,
    originalPrice: p.originalPrice,
    sellingPrice: p.price,
    price: p.price,
    gstRate: null,
    hsnCode: null,
    requiresProductOnlyPhoto:
      p.categorySlug === "innerwear" || p.subcategorySlug === "swimwear",
    badge: p.badge,
    rating: null,
    reviewCount: 0,
    isCategoryHighlight: p.isCategoryHighlight,
    isFeatured: p.isFeatured,
    image: p.image,
    legacyImages: p.legacyImages || [],
    images: [{ url: p.image, alt: p.alt, isFlatLay: false }],
    variants,
    totalStock,
  };
});

export const categories = [
  "All",
  "Clothing",
  "Winter Wear",
  "Footwear",
  "Accessories",
  "Innerwear",
  "Swimwear",
  "Toys",
  "Baby Care",
  "Feeding",
];

export const comingSoonCategories = [
  "Innerwear",
  "Swimwear",
  "Toys",
  "Baby Care",
  "Feeding",
];

export const genders = ["All", "Boys", "Girls", "Unisex"];

export const brands = ["All", "KidsNest"];

export const ages = [
  "All",
  "0-6 months",
  "6-12 months",
  "1-2 years",
  "2-4 years",
];

export const allColors = Array.from(
  new Set(products.flatMap((p) => p.variants.map((v) => v.color)))
).sort();

export const allSizes = Array.from(
  new Set(products.flatMap((p) => p.variants.map((v) => v.ageSize)))
);

export const featuredProducts = products.filter((p) => p.isFeatured);
export const categoryHighlights = products.filter((p) => p.isCategoryHighlight);

export function getProductById(id) {
  return (
    products.find(
      (item) => String(item.id) === String(id) || item.slug === String(id)
    ) || null
  );
}

export function getDefaultVariant(product) {
  if (!product?.variants?.length) return null;
  return product.variants.find((v) => v.stock > 0) || product.variants[0];
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return [];
  return products
    .filter((item) => item.id !== product.id)
    .map((item) => {
      let score = 0;
      if (item.subcategorySlug === product.subcategorySlug) score += 4;
      if (item.categorySlug === product.categorySlug) score += 3;
      if (item.category === product.category) score += 2;
      if (item.gender === product.gender) score += 2;
      if (item.age === product.age) score += 1;
      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}

export function findProductByLegacyMatch(legacyItem) {
  if (!legacyItem) return null;

  const byId = getProductById(legacyItem.id);
  if (byId) return byId;

  if (legacyItem.image) {
    const target = legacyItem.image.replace(/\.png$/i, ".webp");
    const byImage = products.find(
      (item) =>
        item.image === target ||
        item.legacyImages.includes(legacyItem.image) ||
        item.legacyImages.includes(target)
    );
    if (byImage) return byImage;
  }

  if (legacyItem.title) {
    const normalizedTitle = legacyItem.title.trim().toLowerCase();
    const byTitle = products.find(
      (item) => item.title.trim().toLowerCase() === normalizedTitle
    );
    if (byTitle) return byTitle;
  }

  return null;
}
