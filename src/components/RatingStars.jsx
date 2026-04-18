export default function RatingStars({ rating = 0, count, size = "md" }) {
  const filledStars = Math.floor(rating);
  const halfStar = rating - filledStars >= 0.5;
  const emptyStars = 5 - filledStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-2 text-slate-100">
      <div className={`flex items-center gap-1 ${size === "lg" ? "text-xl" : "text-base"}`}>
        {Array.from({ length: filledStars }).map((_, index) => (
          <span key={`full-${index}`} aria-hidden="true">★</span>
        ))}
        {halfStar && <span aria-hidden="true">☆</span>}
        {Array.from({ length: emptyStars }).map((_, index) => (
          <span key={`empty-${index}`} className="text-slate-600" aria-hidden="true">★</span>
        ))}
      </div>
      {rating ? <span className="text-sm text-slate-300">{rating.toFixed(1)}</span> : null}
      {count ? <span className="text-sm text-slate-500">({count})</span> : null}
    </div>
  );
}
