function ProductDescription({ product }) {
  return (
    <div className="mt-12 rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-2xl font-bold">
        Product Description
      </h2>

      <p className="leading-7 text-slate-600">
        {product.description ||
          "This is a premium quality kids product made with soft, safe and comfortable materials. Perfect for everyday use and specially designed for children's comfort and style."}
      </p>
    </div>
  );
}

export default ProductDescription;