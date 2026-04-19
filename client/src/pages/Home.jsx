import { ArrowRight, ShieldCheck, Truck, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import { productApi } from "../services/api.js";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFeatured() {
      try {
        setLoading(true);
        const { data } = await productApi.list({ featured: true, limit: 4 });
        setProducts(data.products);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load featured products.");
      } finally {
        setLoading(false);
      }
    }

    loadFeatured();
  }, []);

  return (
    <>
      <section className="bg-white">
        <div className="container-page grid min-h-[620px] items-center gap-10 py-16 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-widest text-emerald-700">
              Certified industrial procurement
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight text-zinc-950 sm:text-5xl lg:text-6xl">
              Precision tooling and manufacturing equipment for MSME growth.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
              Source machines, gauges, dies, fixtures, and training lab equipment from trusted MSME Tool Rooms.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/products" className="btn-primary">
                Browse Products <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link to="/cart" className="btn-secondary">
                View Cart
              </Link>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1581092160607-ee22731c8d3d?auto=format&fit=crop&w=1100&q=80"
              alt="Industrial CNC machining floor"
              className="h-[460px] w-full rounded-md object-cover shadow-soft"
            />
            <div className="absolute bottom-5 left-5 right-5 grid gap-3 rounded-md bg-white/95 p-4 shadow-lg sm:grid-cols-3">
              {[
                ["250+", "Products"],
                ["24 hr", "Order review"],
                ["ISO", "Tooling quality"]
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="text-2xl font-black text-zinc-950">{value}</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-100">
        <div className="container-page grid gap-4 py-8 md:grid-cols-3">
          {[
            [Wrench, "Application-ready products", "Equipment selected for production, training, and inspection labs."],
            [ShieldCheck, "Secure payments", "Razorpay checkout with verified payment status updates."],
            [Truck, "Order tracking", "Orders move from pending payment to processing after verification."]
          ].map(([Icon, title, copy]) => (
            <div key={title} className="rounded-md bg-white p-5 shadow-sm">
              <Icon className="h-7 w-7 text-emerald-700" />
              <h2 className="mt-4 font-black text-zinc-950">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-14">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-widest text-emerald-700">
              Featured catalogue
            </p>
            <h2 className="mt-2 text-3xl font-black text-zinc-950">Ready for procurement</h2>
          </div>
          <Link to="/products" className="btn-secondary">
            See all products
          </Link>
        </div>

        {loading && <LoadingState label="Loading featured products" />}
        {error && <ErrorState message={error} />}
        {!loading && !error && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
