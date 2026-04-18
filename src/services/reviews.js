const STORAGE_KEY = "product_reviews";

const defaultReviews = {
  "1": [
    {
      id: "r1",
      author: "Ava",
      rating: 5,
      comment: "Excellent quality and fast delivery. Definitely recommend!",
      createdAt: "2026-04-10T12:00:00.000Z",
    },
  ],
  "2": [
    {
      id: "r2",
      author: "Noah",
      rating: 4,
      comment: "Looks great and feels solid. Worth the price.",
      createdAt: "2026-04-12T08:30:00.000Z",
    },
  ],
};

const safeParse = (value) => {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

const getStoredReviews = () => {
  if (typeof window === "undefined") return { ...defaultReviews };
  const stored = safeParse(window.localStorage.getItem(STORAGE_KEY));
  return stored || { ...defaultReviews };
};

const saveStoredReviews = (reviews) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch (error) {
    console.error("Could not save reviews", error);
  }
};

export const fetchProductReviews = async (productId) => {
  const allReviews = getStoredReviews();
  return allReviews[productId] || [];
};

export const submitProductReview = async (productId, review) => {
  const allReviews = getStoredReviews();
  const productReviews = allReviews[productId] || [];
  const newReview = {
    id: `review-${Date.now()}`,
    author: review.author,
    rating: review.rating,
    comment: review.comment,
    createdAt: new Date().toISOString(),
  };
  const updatedReviews = [newReview, ...productReviews];
  const merged = { ...allReviews, [productId]: updatedReviews };
  saveStoredReviews(merged);
  return newReview;
};
