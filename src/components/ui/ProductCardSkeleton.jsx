function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-taupe bg-white p-4 shadow-sm"
    >
      <div className="skeleton aspect-[4/3] w-full rounded-2xl" />
      <div className="mt-4 space-y-3">
        <div className="skeleton h-4 w-20 rounded-full" />
        <div className="skeleton h-5 w-4/5 rounded-lg" />
        <div className="skeleton h-4 w-1/3 rounded-lg" />
        <div className="flex items-center gap-3 pt-2">
          <div className="skeleton h-7 w-20 rounded-lg" />
          <div className="skeleton h-5 w-14 rounded-lg" />
        </div>
        <div className="flex gap-3 pt-3">
          <div className="skeleton h-11 flex-1 rounded-2xl" />
          <div className="skeleton h-11 flex-1 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export default ProductCardSkeleton;
