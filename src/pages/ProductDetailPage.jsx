import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';

import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === Number(id));

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart`);
  };

  if (!product) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-center text-slate-600">Product not found.</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/shop" className="mb-6 inline-flex text-sm font-semibold text-pink-600">← Back to shop</Link>
      <div className="grid gap-8 rounded-[2rem] border border-pink-100 bg-white p-6 shadow-sm lg:grid-cols-[1fr_0.9fr] lg:p-8">
        <img src={product.image} alt={product.title} className="h-[420px] w-full rounded-[1.5rem] object-cover" />
        <div>
          <p className="mb-3 inline-flex rounded-full bg-pink-50 px-3 py-1 text-sm font-semibold text-pink-600">{product.badge}</p>
          <h1 className="text-3xl font-black text-slate-900 sm:text-4xl">{product.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">A premium choice crafted for comfort, style, and everyday joy.</p>
          <div className="mt-6 flex items-center gap-3">
            <p className="text-4xl font-black text-slate-900">₹{product.price.toLocaleString("en-IN")}</p>
            <p className="text-lg text-slate-400 line-through">₹{product.originalPrice.toLocaleString("en-IN")}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={handleAddToCart}
              className="rounded-full bg-[#5A322A] px-6 py-3 font-semibold text-white"
            >
              Add to Cart
            </button>
            <button className="rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700">Add to wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
