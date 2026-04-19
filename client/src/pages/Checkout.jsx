import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { orderApi, paymentApi } from "../services/api.js";
import { formatCurrency } from "../services/format.js";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: ""
};

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Checkout() {
  const navigate = useNavigate();
  const { items, totalAmount, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const orderProducts = useMemo(
    () =>
      items.map((item) => ({
        product: item._id,
        quantity: item.quantity,
        price: item.price
      })),
    [items]
  );

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = "Name is required.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email.";
    if (!/^[6-9]\d{9}$/.test(form.phone)) nextErrors.phone = "Enter a valid 10 digit Indian mobile number.";
    if (form.address.trim().length < 10) nextErrors.address = "Address must be at least 10 characters.";
    if (items.length === 0) nextErrors.cart = "Cart is empty.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    if (!validate()) return;

    try {
      setSubmitting(true);
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Razorpay checkout failed to load. Check your internet connection.");
      }

      const { data: orderData } = await orderApi.create({
        user: form,
        products: orderProducts,
        totalAmount
      });

      const { data: paymentOrder } = await paymentApi.createOrder({
        orderId: orderData.order._id,
        amount: totalAmount
      });

      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        throw new Error("Missing VITE_RAZORPAY_KEY_ID in client environment.");
      }

      const options = {
        key: razorpayKey,
        amount: paymentOrder.razorpayOrder.amount,
        currency: paymentOrder.razorpayOrder.currency,
        name: "MSME Tool Rooms",
        description: "Industrial product order",
        order_id: paymentOrder.razorpayOrder.id,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone
        },
        notes: {
          internalOrderId: orderData.order._id
        },
        theme: {
          color: "#047857"
        },
        handler: async (response) => {
          await paymentApi.verify({
            orderId: orderData.order._id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          });
          clearCart();
          navigate(`/order-confirmation/${orderData.order._id}`);
        },
        modal: {
          ondismiss: () => {
            setMessage("Payment was not completed. Your order remains pending.");
            setSubmitting(false);
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", (response) => {
        setMessage(response.error?.description || "Payment failed. Please try again.");
        setSubmitting(false);
      });
      razorpay.open();
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || "Checkout failed.");
      setSubmitting(false);
    }
  };

  return (
    <section className="container-page py-12">
      <h1 className="text-4xl font-black text-zinc-950">Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <form className="rounded-md border border-zinc-200 bg-white p-6 shadow-sm" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["name", "Name", "text"],
              ["email", "Email", "email"],
              ["phone", "Phone", "tel"]
            ].map(([name, label, type]) => (
              <label key={name} className="block">
                <span className="text-sm font-bold text-zinc-800">{label}</span>
                <input
                  name={name}
                  type={type}
                  value={form[name]}
                  onChange={handleChange}
                  className="field mt-2"
                  placeholder={label}
                />
                {errors[name] && <p className="mt-2 text-sm font-semibold text-red-700">{errors[name]}</p>}
              </label>
            ))}
            <label className="block sm:col-span-2">
              <span className="text-sm font-bold text-zinc-800">Address</span>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                className="field mt-2 min-h-32 resize-y"
                placeholder="Factory, office, or delivery address"
              />
              {errors.address && <p className="mt-2 text-sm font-semibold text-red-700">{errors.address}</p>}
            </label>
          </div>

          {errors.cart && <p className="mt-4 text-sm font-semibold text-red-700">{errors.cart}</p>}
          {message && (
            <p className="mt-4 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
              {message}
            </p>
          )}

          <button className="btn-primary mt-6 w-full sm:w-auto" disabled={submitting}>
            {submitting ? "Opening payment..." : "Submit Order and Pay"}
          </button>
        </form>

        <aside className="h-fit rounded-md border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-zinc-950">Payment summary</h2>
          <div className="mt-5 space-y-4">
            {items.map((item) => (
              <div key={item._id} className="flex justify-between gap-4 text-sm">
                <span className="text-zinc-600">
                  {item.name} x {item.quantity}
                </span>
                <span className="font-bold text-zinc-950">{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-zinc-200 pt-5">
            <div className="flex justify-between text-lg font-black">
              <span>Total</span>
              <span>{formatCurrency(totalAmount)}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
