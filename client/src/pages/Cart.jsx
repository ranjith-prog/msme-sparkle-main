import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatCurrency } from "../services/format.js";

export default function Cart() {
  const { items, totalAmount, updateQuantity, removeFromCart } = useCart();

  if (items.length === 0) {
    return (
      <section className="container-page py-16">
        <div className="rounded-md border border-zinc-200 bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-black text-zinc-950">Your cart is empty</h1>
          <p className="mt-3 text-zinc-600">Add industrial products and continue checkout when ready.</p>
          <Link to="/products" className="btn-primary mt-6">
            Browse Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container-page py-12">
      <h1 className="text-4xl font-black text-zinc-950">Cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item._id} className="grid gap-4 rounded-md border border-zinc-200 bg-white p-4 shadow-sm sm:grid-cols-[120px_1fr_auto]">
              <img src={item.image} alt={item.name} className="h-28 w-full rounded-md object-cover sm:w-28" />
              <div>
                <h2 className="text-lg font-black text-zinc-950">{item.name}</h2>
                <p className="mt-2 font-bold text-zinc-700">{formatCurrency(item.price)}</p>
                <div className="mt-4 inline-flex items-center rounded-md border border-zinc-200">
                  <button
                    className="p-2 transition hover:bg-zinc-100"
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-10 text-center text-sm font-bold">{item.quantity}</span>
                  <button
                    className="p-2 transition hover:bg-zinc-100"
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item._id)}
                className="self-start rounded-md border border-zinc-200 p-2 text-zinc-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                aria-label="Remove product"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-md border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-zinc-950">Order summary</h2>
          <div className="mt-5 space-y-3 text-sm text-zinc-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-zinc-950">{formatCurrency(totalAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes and shipping</span>
              <span>Calculated after review</span>
            </div>
          </div>
          <div className="mt-6 border-t border-zinc-200 pt-5">
            <div className="flex justify-between text-lg font-black text-zinc-950">
              <span>Total</span>
              <span>{formatCurrency(totalAmount)}</span>
            </div>
          </div>
          <Link to="/checkout" className="btn-primary mt-6 w-full">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}
