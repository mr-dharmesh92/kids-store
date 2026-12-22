function ProductReviews() {
  return (
    <section className="mt-16 rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold">
        Customer Reviews
      </h2>

      <div className="space-y-6">
        <div className="border-b pb-4">
          <h4 className="font-semibold">
            Rahul ⭐⭐⭐⭐⭐
          </h4>

          <p className="text-gray-600">
            Excellent quality. My child loved it.
          </p>
        </div>

        <div className="border-b pb-4">
          <h4 className="font-semibold">
            Priya ⭐⭐⭐⭐☆
          </h4>

          <p className="text-gray-600">
            Nice product and fast delivery.
          </p>
        </div>

        <div>
          <h4 className="font-semibold">
            Aman ⭐⭐⭐⭐⭐
          </h4>

          <p className="text-gray-600">
            Worth every rupee. Highly recommended.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ProductReviews;