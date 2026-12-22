function ProductDescription({ product }) {
  return (
    <div className="mt-12 rounded-3xl border border-taupe bg-white p-6 shadow-xs sm:p-8">
      <h2 className="mb-4 text-2xl font-bold text-ink">
        Product Description
      </h2>

      <p className="leading-7 text-muted">
        {product.description ||
          `${product.title} — thoughtfully crafted for everyday comfort and easy movement. Suitable for ages ${product.age}. Full fabric and care specifications will be populated from the catalog database in Phase 4.`}
      </p>

      <dl className="mt-6 grid gap-4 border-t border-taupe pt-6 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
            Category
          </dt>
          <dd className="mt-1 font-semibold text-ink">{product.category}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
            Recommended Age
          </dt>
          <dd className="mt-1 font-semibold text-ink">{product.age}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
            Collection
          </dt>
          <dd className="mt-1 font-semibold capitalize text-ink">
            {product.gender}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default ProductDescription;
