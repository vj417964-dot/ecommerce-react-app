import { useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { fetchProductById } from "../services/api";
import { fetchProductReviews, submitProductReview } from "../services/reviews";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Breadcrumbs from "../components/Breadcrumbs";
import RatingStars from "../components/RatingStars";
import ReviewCard from "../components/ReviewCard";
import { useWishlist } from "../context/WishlistContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewError, setReviewError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { wishlist, toggleWishlist } = useWishlist();
  const isSaved = wishlist.some((item) => item.id === product.id);

  useEffect(() => {
    fetchProductById(id).then(setProduct);
  }, [id]);

  useEffect(() => {
    let active = true;
    setLoadingReviews(true);

    fetchProductReviews(id)
      .then((result) => {
        if (active) setReviews(result);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        if (active) setLoadingReviews(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const averageReview = useMemo(() => {
    if (!reviews.length) return null;
    const total = reviews.reduce((sum, item) => sum + item.rating, 0);
    return total / reviews.length;
  }, [reviews]);

  const handleSubmitReview = async (event) => {
    event.preventDefault();

    if (!user) {
      setReviewError("Please log in to submit a review.");
      return;
    }

    if (!reviewText.trim()) {
      setReviewError("Please add a review comment.");
      return;
    }

    setSubmitting(true);
    setReviewError("");

    try {
      const saved = await submitProductReview(id, {
        author: user,
        rating: Number(reviewRating),
        comment: reviewText.trim(),
      });
      setReviews((current) => [saved, ...current]);
      setReviewText("");
      setReviewRating(5);
    } catch (err) {
      setReviewError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!product.id) {
    return <div className="p-4 text-center text-slate-300">Loading product...</div>;
  }

  return (
    <div className="space-y-8">
      <Breadcrumbs category={product.category} productTitle={product.title} />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30">
            <img
              src={product.image}
              alt={product.title}
              className="mx-auto max-h-[420px] object-contain"
            />
          </div>

          <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-emerald-300">{product.category}</p>
                <h1 className="mt-3 text-3xl font-bold text-white">{product.title}</h1>
              </div>

              <button
                onClick={() => toggleWishlist(product)}
                className={`rounded-full border px-4 py-2 text-sm transition ${isSaved ? "border-rose-400 bg-rose-500/10 text-rose-300" : "border-slate-700/70 text-slate-200 hover:border-emerald-400 hover:text-emerald-300"}`}
              >
                {isSaved ? "Remove from wishlist" : "Add to wishlist"}
              </button>
            </div>

            <p className="mt-4 text-slate-300 leading-7">{product.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="text-3xl font-bold text-emerald-300">${product.price}</span>
              <button
                onClick={() => addToCart(product)}
                className="rounded-full bg-emerald-500 px-6 py-3 text-slate-950 transition hover:bg-emerald-400"
              >
                Add to Cart
              </button>
            </div>

            {product.rating?.rate && (
              <div className="mt-6">
                <RatingStars rating={product.rating.rate} count={product.rating.count} size="lg" />
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Customer reviews</h2>
            <p className="mt-2 text-sm text-slate-400">{product.rating?.count || 0} reviews from the product page</p>
            {averageReview && (
              <div className="mt-4">
                <RatingStars rating={averageReview} count={reviews.length} />
                <p className="mt-2 text-sm text-slate-400">Average rating from submitted reviews.</p>
              </div>
            )}
          </div>

          <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
            <h3 className="text-xl font-semibold text-white">Write a review</h3>
            <p className="mt-2 text-sm text-slate-400">Share your experience with this product.</p>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <label className="block text-sm font-medium text-slate-200">
                Rating
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
                >
                  {[5, 4, 3, 2, 1].map((value) => (
                    <option key={value} value={value}>
                      {value} stars
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium text-slate-200">
                Review
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  rows={4}
                  className="mt-2 w-full rounded-3xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
                  placeholder="Tell us what you liked or what could be better."
                />
              </label>

              {reviewError && <p className="text-sm text-rose-300">{reviewError}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-3xl bg-emerald-500 px-5 py-3 text-base font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit review"}
              </button>
            </form>
          </div>
        </aside>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-white">Latest reviews</h2>
          <p className="text-sm text-slate-400">{reviews.length} review(s)</p>
        </div>

        {loadingReviews ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {[...Array(2)].map((_, index) => (
              <div key={index} className="animate-pulse rounded-[1.75rem] border border-slate-700/50 bg-slate-900/80 p-6" />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-8 text-slate-400">
            No reviews yet. Be the first to leave feedback.
          </div>
        ) : (
          <div className="grid gap-4">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
