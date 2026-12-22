function ProductDescription({ product }) {
  const firstVariant = product.variants?.[0];

  return (
    <div className="mt-12 rounded-2xl border border-taupe bg-white p-6 shadow-xs sm:p-8">
      <h2 className="mb-4 text-2xl font-bold text-ink">
        Product Details &amp; Specifications
      </h2>

      <p className="leading-7 text-muted">
        {product.description ||
          `${product.title} — [PLACEHOLDER] Add verified product description, stitching, and wash-care details in the Admin Panel (Phase 5).`}
      </p>

      <dl className="mt-6 grid gap-4 border-t border-taupe pt-6 text-sm sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
            Brand
          </dt>
          <dd className="mt-1 font-semibold text-ink">{product.brand}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
            Category
          </dt>
          <dd className="mt-1 font-semibold text-ink">
            {product.category} / {product.subcategory}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
            Recommended Age
          </dt>
          <dd className="mt-1 font-semibold text-ink">{product.age}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
            Fabric &amp; Care
          </dt>
          <dd className="mt-1 font-medium text-ink">{product.fabric}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
            Sample SKU / Barcode
          </dt>
          <dd className="mt-1 font-mono text-xs text-ink">
            {firstVariant?.sku || "—"} / {firstVariant?.barcode || "—"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
            HSN / GST Rate
          </dt>
          <dd className="mt-1 font-medium text-muted">
            {product.hsnCode || "[PLACEHOLDER]"} /{" "}
            {product.gstRate != null ? `${product.gstRate}%` : "[PLACEHOLDER]"}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default ProductDescription;
