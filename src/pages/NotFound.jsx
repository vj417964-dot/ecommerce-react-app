import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-10 text-center shadow-2xl shadow-slate-950/30">
      <h1 className="text-4xl font-bold text-white">Page not found</h1>
      <p className="mt-4 text-slate-300">The page you are looking for does not exist.</p>
      <Link className="mt-8 inline-flex rounded-full bg-emerald-500 px-6 py-3 text-slate-950 transition hover:bg-emerald-400" to="/">
        Go home
      </Link>
    </div>
  );
}
