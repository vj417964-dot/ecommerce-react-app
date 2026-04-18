import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-10 text-center text-slate-300 shadow-2xl shadow-slate-950/30">
        <h1 className="text-3xl font-bold text-white">Your wishlist is empty</h1>
        <p className="mt-4 text-slate-400">Save items to wishlist and find them quickly later.</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-emerald-500 px-6 py-3 text-slate-950 transition hover:bg-emerald-400"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/30">
        <h1 className="text-3xl font-bold text-white">Wishlist</h1>
        <p className="mt-2 text-slate-400">Saved products you are interested in.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {wishlist.map((product) => (
          <div key={product.id} className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-4 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1">
            <div className="overflow-hidden rounded-[1.75rem] bg-slate-950 p-6">
              <img src={product.image} alt={product.title} className="mx-auto h-40 w-full object-contain" />
            </div>
            <div className="mt-4 space-y-3">
              <h2 className="truncate text-sm font-semibold text-slate-100">{product.title}</h2>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{product.category}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-emerald-300">${product.price}</span>
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="rounded-full border border-rose-500/40 px-3 py-1 text-sm text-rose-300 transition hover:bg-rose-500/10"
                >
                  Remove
                </button>
              </div>
              <Link
                to={`/product/${product.id}`}
                className="inline-flex w-full justify-center rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                View details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
