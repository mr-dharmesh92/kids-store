import { FiStar } from "react-icons/fi";

const reviews = [
  {
    name: "Maya P.",
    role: "Verified Buyer",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "Outstanding quality and super fast delivery. My daughter absolutely loves the outfits.",
    rating: 5,
  },
  {
    name: "Nina R.",
    role: "Happy Parent",
    image: "https://i.pravatar.cc/150?img=47",
    review:
      "Beautiful designs and excellent quality. Everything I needed was available in one place.",
    rating: 5,
  },
  {
    name: "Aarav S.",
    role: "Verified Buyer",
    image: "https://i.pravatar.cc/150?img=14",
    review:
      "Premium feel, easy shopping experience and amazing customer support.",
    rating: 5,
  },
];

function ReviewsSection() {
  return (
    <section className="bg-pink-50 py-20">
      <div className="mx-auto max-w-7xl px-4">

        <div className="mb-14 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-pink-500">
            Customer Reviews
          </p>

          <h2 className="mt-3 text-4xl font-black text-slate-900">
            Parents Love KidsNest ❤️
          </h2>

          <p className="mt-4 text-lg text-slate-500">
            Trusted by thousands of happy families.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="rounded-3xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-5 flex">
                {[...Array(review.rating)].map((_, i) => (
                  <FiStar
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="leading-8 text-slate-600">
                "{review.review}"
              </p>

              <div className="mt-8 flex items-center gap-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-slate-900">
                    {review.name}
                  </h3>

                  <p className="text-sm text-pink-500">
                    {review.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ReviewsSection;