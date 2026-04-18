import { useOrders } from "../context/OrdersContext";

export default function MyOrders() {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-8 text-slate-300">You have no orders yet.</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/20">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Order placed</p>
                <p className="mt-2 text-xl font-semibold text-white">{new Date(order.placedAt).toLocaleDateString()}</p>
              </div>
              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">{order.status}</span>
            </div>
            <div className="mt-6 space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-3xl bg-slate-950/80 p-4">
                  <p className="text-sm text-slate-200">{item.title}</p>
                  <span className="text-sm font-semibold text-emerald-300">${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
