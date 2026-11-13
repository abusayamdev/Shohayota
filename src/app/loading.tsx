// This file: Loading screen displayed while a route finishes preparing content.
export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="mx-auto flex min-h-[55vh] max-w-7xl items-center justify-center px-4 py-16"
    >
      <span className="h-9 w-9 animate-spin rounded-full border-4 border-emerald-100 border-t-[#075b45]" />
      <span className="sr-only">Loading page content...</span>
    </div>
  );
}
