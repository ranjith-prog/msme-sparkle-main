import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { productApi } from "../services/api.js";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await productApi.list();
      setProducts(data.products);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return products;
    return products.filter((product) =>
      [product.name, product.description, product.category].join(" ").toLowerCase().includes(term)
    );
  }, [products, query]);

  if (loading) return <LoadingState label="Loading products" />;
  if (error) return <ErrorState message={error} onRetry={loadProducts} />;

  return (
    <section className="container-page py-12">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-black uppercase tracking-widest text-emerald-700">
            Product catalogue
          </p>
          <h1 className="mt-2 text-4xl font-black text-zinc-950">Industrial products</h1>
          <p className="mt-3 max-w-2xl text-zinc-600">
            Browse tool room equipment, precision parts, and manufacturing support products.
          </p>
        </div>
        <label className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="field pl-10"
            placeholder="Search products"
          />
        </label>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="mt-10 rounded-md border border-zinc-200 bg-white p-8 text-center text-zinc-600">
          No products matched your search.
        </div>
      )}
    </section>
  );
}
