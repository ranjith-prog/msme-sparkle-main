import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import { orderApi } from "../services/api.js";
import { formatCurrency } from "../services/format.js";

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrder() {
      try {
        setLoading(true);
        const { data } = await orderApi.getById(id);
        setOrder(data.order);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load order.");
      } finally {
        setLoading(false);
      }
    }

    loadOrder();
  }, [id]);

  if (loading) return <LoadingState label="Loading order" />;
  if (error) return <ErrorState message={error} />;
  if (!order) return null;

  return (
    <section className="container-page py-16">
      <div className="rounded-md border border-emerald-200 bg-white p-8 shadow-sm">
        <CheckCircle2 className="h-14 w-14 text-emerald-700" />
        <h1 className="mt-5 text-4xl font-black text-zinc-950">Order confirmed</h1>
        <p className="mt-3 text-zinc-600">
          Order {order._id} is {order.paymentStatus} and marked {order.orderStatus}.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-zinc-200 p-5">
            <h2 className="font-black text-zinc-950">Customer</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              {order.user.name}
              <br />
              {order.user.email}
              <br />
              {order.user.phone}
              <br />
              {order.user.address}
            </p>
          </div>
          <div className="rounded-md border border-zinc-200 p-5">
            <h2 className="font-black text-zinc-950">Order total</h2>
            <p className="mt-3 text-3xl font-black text-zinc-950">{formatCurrency(order.totalAmount)}</p>
            {order.payment?.razorpayPaymentId && (
              <p className="mt-2 text-sm text-zinc-600">Payment ID: {order.payment.razorpayPaymentId}</p>
            )}
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {order.products.map((item) => (
            <div key={item._id} className="flex justify-between rounded-md border border-zinc-200 p-4 text-sm">
              <span className="font-bold text-zinc-950">{item.product?.name || "Product"}</span>
              <span className="text-zinc-600">
                {item.quantity} x {formatCurrency(item.price)}
              </span>
            </div>
          ))}
        </div>

        <Link to="/products" className="btn-primary mt-8">
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
