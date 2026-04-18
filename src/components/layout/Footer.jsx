export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/95 py-8 text-slate-400 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-lg font-semibold text-white">Shop</p>
          <p className="mt-1 text-sm text-slate-500">Modern products for everyday life.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a href="/" className="transition hover:text-white">Home</a>
          <a href="/cart" className="transition hover:text-white">Cart</a>
          <a href="/login" className="transition hover:text-white">Login</a>
        </div>
      </div>
    </footer>
  );
}
