"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-md text-lg text-[var(--muted)]">
        We’re sorry. Please try again or return to the homepage.
      </p>
      <div className="mt-8 flex gap-4">
        <button
          onClick={reset}
          className="rounded-full bg-gradient-to-r from-sky-500 to-sky-600 px-6 py-3 text-sm font-medium text-white shadow-md transition-all hover:from-sky-600 hover:to-sky-700"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border-2 border-sky-300 px-6 py-3 text-sm font-medium text-sky-700 transition-colors hover:bg-sky-50"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
