import { useLocation, Link } from "react-router-dom";

export default function OrderSuccess() {
  const location = useLocation();
  const orderId = location.state?.orderId || "#0000";

  return (
    <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-10 shadow-2xl shadow-slate-950/30 text-center">
      <div className="mb-6 inline-flex rounded-full bg-emerald-500/15 px-4 py-2 text-sm uppercase tracking-[0.32em] text-emerald-200">
        Order confirmed
      </div>
      <h1 className="text-4xl font-bold text-white">Thank you for your purchase!</h1>
      <p className="mt-4 text-slate-300">Your order has been placed successfully.</p>
      <p className="mt-2 text-slate-400">Order number: <span className="font-semibold text-white">{orderId}</span></p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
        <Link className="rounded-full bg-emerald-500 px-6 py-3 text-slate-950 transition hover:bg-emerald-400" to="/">
          Back to home
        </Link>
        <Link className="rounded-full border border-slate-700/70 px-6 py-3 text-slate-200 transition hover:border-emerald-400" to="/orders">
          View order history
        </Link>
      </div>
    </div>
  );
}
