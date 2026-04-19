export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="container-page grid gap-6 py-8 text-sm text-zinc-600 md:grid-cols-3">
        <div>
          <p className="font-bold text-zinc-950">MSME Tool Rooms</p>
          <p className="mt-2">Industrial tooling, precision equipment, and manufacturing support.</p>
        </div>
        <p>Secure checkout powered by Razorpay.</p>
        <p className="md:text-right">Built for reliable procurement workflows.</p>
      </div>
    </footer>
  );
}
