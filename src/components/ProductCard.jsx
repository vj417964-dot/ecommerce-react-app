import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, title, image, price } = product;

  return (
    <div className="group overflow-hidden rounded-lg border border-slate-700/40 bg-slate-950/95 p-3 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-950/20">
      <Link to={`/product/${id}`} className="group block">
        <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl bg-slate-900 p-2 transition duration-300 group-hover:bg-slate-800">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-contain"
          />
        </div>

        <h2 className="mt-3 min-h-[2.5rem] overflow-hidden text-sm font-semibold leading-5 text-slate-100">
          {title}
        </h2>

        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-emerald-300">${price}</span>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => addToCart(product)}
        className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
      >
        Add
      </button>
    </div>
  );
}

export default ProductCard;
