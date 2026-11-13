// This file: App-level error boundary used for runtime recovery in the site shell.
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface RouteErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function RouteError({ error, retry }: RouteErrorProps) {
  useEffect(() => {
    console.error("A page could not be rendered.", error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[55vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-amber-700">
        <AlertTriangle aria-hidden="true" className="h-7 w-7" />
      </span>
      <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#075b45]">Page unavailable</p>
      <h1 className="mb-3 text-3xl font-bold text-[#173b34]">We couldn&apos;t load this page</h1>
      <p className="mb-6 max-w-lg text-gray-600">
        Something went wrong while opening this page. Please try again, or return to the homepage.
      </p>
      {error.digest && <p className="mb-5 text-xs text-gray-500">Reference: {error.digest}</p>}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={retry}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-[#075b45] px-4 text-sm font-semibold text-white hover:bg-[#064537] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075b45] focus-visible:ring-offset-2"
        >
          <RotateCcw aria-hidden="true" className="h-4 w-4" />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-md border border-gray-300 px-4 text-sm font-semibold text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075b45] focus-visible:ring-offset-2"
        >
          Go to homepage
        </Link>
      </div>
    </section>
  );
}
