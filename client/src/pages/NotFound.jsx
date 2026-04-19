import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-page py-20 text-center">
      <h1 className="text-5xl font-black text-zinc-950">404</h1>
      <p className="mt-4 text-zinc-600">This page does not exist.</p>
      <Link to="/" className="btn-primary mt-8">
        Go Home
      </Link>
    </section>
  );
}
