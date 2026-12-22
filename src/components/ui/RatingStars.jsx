import { FiStar } from "react-icons/fi";

function RatingStars({ rating, reviewCount = 0 }) {
  if (rating == null || reviewCount === 0) {
    return (
      <span className="text-sm text-slate-500">
        No reviews yet
      </span>
    );
  }

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <FiStar
          key={star}
          className={`${
            star <= Math.round(rating)
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }`}
          size={18}
        />
      ))}

      <span className="ml-2 text-sm text-slate-500">
        ({rating})
      </span>
    </div>
  );
}

export default RatingStars;
