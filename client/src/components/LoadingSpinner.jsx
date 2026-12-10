function LoadingSpinner({ message = 'Loading products...' }) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center py-16" role="status" aria-live="polite">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-2 border-line" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-brand border-r-brand/40" />
      </div>
      <p className="mt-5 text-sm tracking-wide text-muted">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
