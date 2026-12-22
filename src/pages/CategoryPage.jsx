import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { FiShield } from "react-icons/fi";
import { products } from "../data/products";
import {
  getCategoryBySlug,
  getSubcategoryInfo,
  PHOTO_POLICY_NOTICE,
} from "../data/categoryTree";
import ProductCard from "../components/ui/ProductCard";
import EmptyState from "../components/ui/EmptyState";

const legacyAliases = {
  footwear: {
    title: "Footwear",
    description: "Soft-sole shoes, socks, sandals, and cozy booties.",
    filter: (p) => p.category === "Footwear",
  },
  accessories: {
    title: "Accessories",
    description: "Everyday caps and cozy add-ons to complete every outfit.",
    filter: (p) => p.category === "Accessories",
  },
  toys: {
    title: "Toys & Play",
    description: "Fun and learning toys — coming soon to KidsNest.",
    comingSoon: true,
    filter: () => false,
  },
  "baby-care": {
    title: "Baby Care",
    description: "Everyday baby care essentials — coming soon to KidsNest.",
    comingSoon: true,
    filter: () => false,
  },
  feeding: {
    title: "Feeding Essentials",
    description: "Safe feeding gear — coming soon to KidsNest.",
    comingSoon: true,
    filter: () => false,
  },
  swimwear: {
    title: "Swimwear",
    description: "Kids swimwear — coming soon to KidsNest.",
    comingSoon: true,
    requiresProductOnlyPhoto: true,
    filter: () => false,
  },
};

function CategoryPage() {
  const { slug, sub } = useParams();

  const viewModel = useMemo(() => {
    const normalizedSlug = String(slug || "").toLowerCase();

    if (sub) {
      const subInfo = getSubcategoryInfo(normalizedSlug, sub);
      if (subInfo) {
        const items = products.filter(
          (p) =>
            p.categorySlug === subInfo.category.slug &&
            p.subcategorySlug === subInfo.subcategory.slug
        );
        return {
          title: `${subInfo.category.name} — ${subInfo.subcategory.name}`,
          description: subInfo.category.description,
          category: subInfo.category,
          activeSub: subInfo.subcategory.slug,
          requiresProductOnlyPhoto: subInfo.requiresProductOnlyPhoto,
          comingSoon: items.length === 0,
          items,
        };
      }
      return null;
    }

    const treeCat = getCategoryBySlug(normalizedSlug);
    if (treeCat) {
      const items =
        normalizedSlug === "boys"
          ? products.filter((p) => p.gender === "boys")
          : normalizedSlug === "girls"
            ? products.filter((p) => p.gender === "girls")
            : normalizedSlug === "baby"
              ? products.filter(
                  (p) => p.age === "0-6 months" || p.age === "6-12 months"
                )
              : products.filter((p) => p.categorySlug === normalizedSlug);

      return {
        title: treeCat.name,
        description: treeCat.description,
        category: treeCat,
        activeSub: null,
        requiresProductOnlyPhoto: treeCat.requiresProductOnlyPhoto,
        comingSoon: items.length === 0,
        items,
      };
    }

    const alias = legacyAliases[normalizedSlug];
    if (alias) {
      const items = products.filter(alias.filter);
      return {
        title: alias.title,
        description: alias.description,
        category: null,
        activeSub: null,
        requiresProductOnlyPhoto: Boolean(alias.requiresProductOnlyPhoto),
        comingSoon: Boolean(alias.comingSoon || items.length === 0),
        items,
      };
    }

    return null;
  }, [slug, sub]);

  if (!viewModel) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16">
        <EmptyState
          title="Category not found"
          description="Try a different collection or browse the full shop."
          actionLabel="Visit Shop"
          actionTo="/shop"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted sm:text-sm">
        <Link to="/" className="hover:text-brand">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-brand">
          Shop
        </Link>
        {viewModel.category && viewModel.activeSub ? (
          <>
            <span>/</span>
            <Link
              to={`/category/${viewModel.category.slug}`}
              className="hover:text-brand"
            >
              {viewModel.category.name}
            </Link>
            <span>/</span>
            <span className="font-semibold text-ink">
              {
                viewModel.category.subcategories.find(
                  (s) => s.slug === viewModel.activeSub
                )?.name
              }
            </span>
          </>
        ) : (
          <>
            <span>/</span>
            <span className="font-semibold text-ink">{viewModel.title}</span>
          </>
        )}
      </nav>

      <div className="mb-8 rounded-2xl border border-[#E9E5EF] bg-gradient-to-br from-[#EAE4F5] via-[#F2EEF8] to-white p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-light">
          {viewModel.comingSoon ? "Coming Soon" : "Collection"}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
          {viewModel.title}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">{viewModel.description}</p>

        {viewModel.requiresProductOnlyPhoto && (
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-brand-light/40 bg-sand p-4 text-xs leading-5 text-ink">
            <FiShield className="mt-0.5 shrink-0 text-brand" size={16} aria-hidden="true" />
            <span>{PHOTO_POLICY_NOTICE}</span>
          </div>
        )}

        {viewModel.category && (
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to={`/category/${viewModel.category.slug}`}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                !viewModel.activeSub
                  ? "bg-brand text-white"
                  : "bg-sand text-ink hover:bg-taupe"
              }`}
            >
              All {viewModel.category.name}
            </Link>
            {viewModel.category.subcategories.map((sc) => (
              <Link
                key={sc.slug}
                to={`/category/${viewModel.category.slug}/${sc.slug}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  viewModel.activeSub === sc.slug
                    ? "bg-brand text-white"
                    : "bg-sand text-ink hover:bg-taupe"
                }`}
              >
                {sc.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {viewModel.items.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {viewModel.items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Launching Soon"
          description="No real inventory has been added to this collection yet. Browse our stocked clothing, winter wear, footwear, and caps in the meantime."
          actionLabel="Browse Available Products"
          actionTo="/shop"
        />
      )}
    </div>
  );
}

export default CategoryPage;
