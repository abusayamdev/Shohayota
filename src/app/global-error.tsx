// This file: Critical error screen shown when the app fails at a higher level.
"use client";

import { useEffect } from "react";
import "./globals.css";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error("The application shell could not be rendered.", error);
  }, [error]);

  return (
    <html lang="en">
      {/* This route replaces the root layout, so it loads its own base styles. */}
      <body className="flex min-h-screen items-center justify-center bg-[#fbfcfa] px-4 font-sans text-[#173b34]">
        <main className="max-w-lg text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#075b45]">Shohayota</p>
          <h1 className="mb-3 text-3xl font-bold">We&apos;re having trouble loading the website</h1>
          <p className="mb-5 text-gray-600">
            Please try again. If the problem continues, return later.
          </p>
          {error.digest && <p className="mb-5 text-xs text-gray-500">Reference: {error.digest}</p>}
          <button
            type="button"
            onClick={retry}
            className="rounded-md bg-[#075b45] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#064537] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075b45] focus-visible:ring-offset-2"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
