import { ArrowLeft, ShoppingCart, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import { useCart } from "../context/CartContext.jsx";
import { productApi } from "../services/api.js";
import { formatCurrency } from "../services/format.js";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        const { data } = await productApi.getById(id);
        setProduct(data.product);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load product.");
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  const handleAdd = () => {
    addToCart(product);
    setNotice("Added to cart.");
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/checkout");
  };

  if (loading) return <LoadingState label="Loading product" />;
  if (error) return <ErrorState message={error} />;
  if (!product) return null;

  return (
    <section className="container-page py-12">
      <Link to="/products" className="inline-flex items-center text-sm font-bold text-zinc-600 hover:text-emerald-700">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to products
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-md border border-zinc-200 bg-white">
          <img src={product.image} alt={product.name} className="h-full min-h-[360px] w-full object-cover" />
        </div>

        <div className="self-center">
          <p className="text-sm font-black uppercase tracking-widest text-emerald-700">
            {product.category || "Tool Room Product"}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-zinc-950">{product.name}</h1>
          <p className="mt-5 text-3xl font-black text-zinc-950">{formatCurrency(product.price)}</p>
          <p className="mt-6 text-lg leading-8 text-zinc-600">{product.description}</p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button className="btn-secondary" onClick={handleAdd}>
              <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
            </button>
            <button className="btn-primary" onClick={handleBuyNow}>
              <Zap className="mr-2 h-4 w-4" /> Buy Now
            </button>
          </div>

          {notice && (
            <p className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
              {notice}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
