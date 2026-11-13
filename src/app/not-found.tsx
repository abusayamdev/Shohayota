// This file: Custom 404 page for missing application routes.
import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[55vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-[#075b45]">
        <SearchX aria-hidden="true" className="h-7 w-7" />
      </span>
      <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#075b45]">404 · Page not found</p>
      <h1 className="mb-3 text-3xl font-bold text-[#173b34]">We can&apos;t find that page</h1>
      <p className="mb-6 max-w-lg text-gray-600">
        The link may be out of date, or the page may have moved. Check the address or return home.
      </p>
      <Link
        href="/"
        className="inline-flex h-10 items-center gap-2 rounded-md bg-[#075b45] px-4 text-sm font-semibold text-white hover:bg-[#064537] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075b45] focus-visible:ring-offset-2"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back to homepage
      </Link>
    </section>
  );
}
