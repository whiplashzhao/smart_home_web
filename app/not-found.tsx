import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-lg text-[var(--muted)]">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/"
          className="rounded-full bg-gradient-to-r from-sky-500 to-sky-600 px-6 py-3 text-sm font-medium text-white shadow-md transition-all hover:from-sky-600 hover:to-sky-700"
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          className="rounded-full border-2 border-sky-300 px-6 py-3 text-sm font-medium text-sky-700 transition-colors hover:bg-sky-50"
        >
          View Products
        </Link>
      </div>
    </div>
  );
}
