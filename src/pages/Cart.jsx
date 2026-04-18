import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30">
        <h1 className="text-3xl font-semibold text-white">Your Cart</h1>
        {cart.length === 0 ? (
          <p className="mt-4 text-slate-300">Your cart is empty. Browse products to add something nice.</p>
        ) : (
          <div className="mt-6 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-[1.75rem] border border-slate-700/50 bg-slate-950/80 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                  <p className="mt-1 text-sm text-slate-400">Qty: {item.qty}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold text-emerald-300">${(item.price * item.qty).toFixed(2)}</span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="rounded-full border border-slate-700/70 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Order total</p>
              <p className="mt-1 text-2xl font-bold text-white">${total.toFixed(2)}</p>
            </div>
            <button
              onClick={() => navigate("/checkout")}
              className="rounded-full bg-emerald-500 px-6 py-3 text-slate-950 transition hover:bg-emerald-400"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
