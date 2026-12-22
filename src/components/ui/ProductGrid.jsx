import ProductCard from "./ProductCard";
import EmptyState from "./EmptyState";

function ProductGrid({ products, view = "grid", onReset }) {
  if (!products || products.length === 0) {
    return (
      <EmptyState
        title="No matching pieces found"
        description="Try adjusting your category, size, color, or price filters."
        actionLabel={onReset ? "Reset Filters" : undefined}
        onAction={onReset}
      />
    );
  }

  if (view === "list") {
    return (
      <div className="space-y-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} view="list" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} view="grid" />
      ))}
    </div>
  );
}

export default ProductGrid;
