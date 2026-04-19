import { Link } from "react-router-dom";
import { formatCurrency } from "../services/format.js";

export default function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-md border border-zinc-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-500 hover:shadow-soft">
      <Link to={`/product/${product._id}`} className="block">
        <div className="aspect-[4/3] overflow-hidden bg-zinc-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          {product.category || "Tool Room Product"}
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-12 text-lg font-black text-zinc-950">
          {product.name}
        </h3>
        <p className="mt-3 text-xl font-black text-zinc-950">{formatCurrency(product.price)}</p>
        <Link to={`/product/${product._id}`} className="btn-secondary mt-5 w-full">
          View
        </Link>
      </div>
    </article>
  );
}
