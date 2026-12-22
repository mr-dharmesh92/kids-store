import { FiStar } from "react-icons/fi";

function RatingStars({ rating, reviewCount = 0 }) {
  if (rating == null || reviewCount === 0) {
    return (
      <span className="text-xs font-medium text-muted">
        No reviews yet
      </span>
    );
  }

  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Rated ${rating} out of 5 from ${reviewCount} reviews`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <FiStar
          key={star}
          aria-hidden="true"
          className={
            star <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-taupe-deep"
          }
          size={15}
        />
      ))}
      <span className="ml-1.5 text-xs text-muted">
        ({rating}) · {reviewCount}
      </span>
    </div>
  );
}

export default RatingStars;
