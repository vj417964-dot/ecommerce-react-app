import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const categories = ["All", "Grocery", "Beverages", "Snacks", "Home", "Beauty"];

function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchTerm(params.get("q") || "");
  }, [location.search]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + (item.qty || 1), 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/");
    }
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-700/60 bg-slate-950/95 backdrop-blur-xl shadow-sm shadow-slate-950/20">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link to="/" className="rounded-full border border-slate-700/70 bg-slate-900/90 px-3 py-2 text-sm font-semibold text-emerald-300 transition hover:border-emerald-400/40 hover:text-white">
            <span className="text-base">QuickKart</span>
          </Link>
          <div className="hidden items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-2 text-xs text-slate-400 md:flex">
            <span className="font-semibold text-slate-100">Fast delivery</span>
            <span>•</span>
            <span>Everywhere, now</span>
          </div>
        </div>

        <form
          onSubmit={handleSearch}
          className="hidden flex-1 items-center md:flex"
          aria-label="Search products"
        >
          <label className="relative flex w-full items-center rounded-full border border-slate-700/70 bg-slate-900/90 px-3 py-2 shadow-sm shadow-slate-950/10 transition focus-within:border-emerald-400/70">
            <span className="text-slate-500">🔍</span>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search products, brands or categories"
              className="ml-3 w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
            />
          </label>
          <button
            type="submit"
            className="ml-3 hidden rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 md:inline-flex"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/90 text-slate-200 transition hover:bg-slate-800 md:hidden"
            aria-label="Toggle navigation menu"
          >
            <span className="text-xl">{mobileOpen ? "✕" : "☰"}</span>
          </button>

          <div className="hidden items-center gap-2 md:flex">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm font-medium transition ${
                  isActive ? "bg-slate-800 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              Home
            </NavLink>

            <div className="relative">
              <button
                type="button"
                onClick={() => setCategoryOpen((current) => !current)}
                className="inline-flex items-center gap-1 rounded-full border border-slate-700/70 bg-slate-900/90 px-3 py-2 text-sm text-slate-300 transition hover:border-emerald-400/70 hover:text-white"
              >
                Categories
                <span className="text-slate-500">▾</span>
              </button>
              {categoryOpen && (
                <div className="absolute left-0 mt-2 w-44 rounded-2xl border border-slate-700/70 bg-slate-950/95 p-2 shadow-xl shadow-slate-950/30">
                  {categories.map((name) => (
                    <Link
                      key={name}
                      to="/"
                      className="block rounded-2xl px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-900"
                      onClick={() => setCategoryOpen(false)}
                    >
                      {name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/wishlist"
              className="relative inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/90 px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <span>♡</span>
              <span>Wishlist</span>
              {wishlistCount > 0 && (
                <span className="absolute -right-2 top-0 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-rose-500 px-1.5 text-[11px] font-semibold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/90 px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <span>🛒</span>
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="absolute -right-2 top-0 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[11px] font-semibold text-slate-950">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/90 px-3 py-2 text-sm text-slate-200">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-slate-950">
                  {user.charAt(0).toUpperCase()}
                </span>
                <span>Hi, {user}</span>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-full bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-700/60 bg-slate-950/95 px-4 pb-4 pt-3 shadow-xl shadow-slate-950/20">
          <form onSubmit={handleSearch} className="flex items-center gap-3 rounded-full border border-slate-700/70 bg-slate-900/90 px-3 py-2">
            <span className="text-slate-500">🔍</span>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search for items"
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
            />
            <button type="submit" className="rounded-full bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400">
              Go
            </button>
          </form>

          <div className="mt-4 space-y-2">
            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive ? "bg-slate-900 text-white" : "text-slate-300 hover:bg-slate-900"
                }`
              }
            >
              Home
            </NavLink>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-900/90 p-3">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-500">Categories</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {categories.map((name) => (
                  <Link
                    key={name}
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-2xl bg-slate-950 px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-900"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              to="/wishlist"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/90 px-4 py-3 text-sm text-slate-200 transition hover:bg-slate-900"
            >
              <span>Wishlist</span>
              {wishlistCount > 0 && (
                <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/90 px-4 py-3 text-sm text-slate-200 transition hover:bg-slate-900"
            >
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-semibold text-slate-950">
                  {cartCount}
                </span>
              )}
            </Link>
            {user ? (
              <div className="rounded-2xl border border-slate-700/70 bg-slate-900/90 px-4 py-3 text-sm text-slate-200">
                <div className="flex items-center justify-between gap-3">
                  <span>Hi, {user}</span>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="rounded-full bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block rounded-2xl bg-emerald-500 px-4 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
