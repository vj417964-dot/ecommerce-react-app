import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";
import { useState } from "react";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!address.trim()) {
      setError("Please enter delivery address details.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const order = placeOrder({
        items: cart,
        total,
        address: address.trim(),
        paymentMethod,
      });
      clearCart();
      navigate("/success", { state: { orderId: order.id } });
    } catch (err) {
      setError(err.message || "Could not place your order.");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return <div className="p-6 text-slate-300">Your cart is empty. Add products before checkout.</div>;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={handleSubmit} className="space-y-6 rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/30">
        <div>
          <h1 className="text-3xl font-bold text-white">Checkout</h1>
          <p className="mt-2 text-slate-400">Fill in your address and confirm payment.</p>
        </div>

        {error && <div className="rounded-3xl bg-rose-500/15 p-4 text-sm text-rose-300">{error}</div>}

        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-200">
            Delivery address
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={4}
              className="mt-2 w-full rounded-3xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
            />
          </label>

          <label className="block text-sm font-medium text-slate-200">
            Payment method
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="mt-2 w-full rounded-3xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
            >
              <option value="card">Card</option>
              <option value="wallet">Wallet</option>
              <option value="upi">UPI</option>
            </select>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-3xl bg-emerald-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Processing payment..." : "Place order"}
        </button>
      </form>

      <aside className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/20">
        <h2 className="text-2xl font-semibold text-white">Order summary</h2>
        <div className="mt-6 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-3xl bg-slate-950/70 p-4">
              <p className="text-sm text-slate-200">{item.title}</p>
              <span className="text-sm font-semibold text-emerald-300">${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-3xl bg-slate-950/70 p-4">
          <div className="flex items-center justify-between text-slate-300">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-white">
            <span>Total</span>
            <span className="text-xl font-bold text-emerald-300">${total.toFixed(2)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
