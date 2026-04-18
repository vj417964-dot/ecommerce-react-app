export default function ReviewCard({ review }) {
  return (
    <article className="rounded-[1.75rem] border border-slate-700/50 bg-slate-950/80 p-5 shadow-lg shadow-slate-950/10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-white">{review.author}</p>
          <p className="text-xs text-slate-500">{new Date(review.createdAt).toLocaleDateString()}</p>
        </div>
        <div className="rounded-full bg-slate-900 px-3 py-1 text-sm font-semibold text-emerald-300">
          {review.rating} ★
        </div>
      </div>
      <p className="mt-4 text-slate-300">{review.comment}</p>
    </article>
  );
}
