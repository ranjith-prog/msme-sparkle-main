export default function LoadingState({ label = "Loading" }) {
  return (
    <div className="container-page py-16">
      <div className="rounded-md border border-zinc-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-zinc-200 border-t-emerald-700" />
        <p className="mt-4 text-sm font-semibold text-zinc-600">{label}</p>
      </div>
    </div>
  );
}
