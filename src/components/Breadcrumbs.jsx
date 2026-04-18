import { Link } from "react-router-dom";

export default function Breadcrumbs({ category, productTitle }) {
  return (
    <nav className="mb-4 text-sm text-slate-400" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link className="text-emerald-300 hover:text-emerald-200" to="/">
            Home
          </Link>
        </li>
        <li>/</li>
        <li>{category}</li>
        <li>/</li>
        <li className="max-w-[14rem] truncate text-slate-100">{productTitle}</li>
      </ol>
    </nav>
  );
}
