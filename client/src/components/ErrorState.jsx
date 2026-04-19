export default function ErrorState({ message = "Something went wrong.", onRetry }) {
  return (
    <div className="container-page py-16">
      <div className="rounded-md border border-red-200 bg-red-50 p-8 text-center">
        <p className="font-bold text-red-800">{message}</p>
        {onRetry && (
          <button className="btn-secondary mt-5" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    </div>
  );
}
