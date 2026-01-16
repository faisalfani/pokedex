"use client";

import Link from "next/link";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  const message =
    error instanceof Error && error.message
      ? error.message
      : "An unexpected error occurred. Please try again.";

  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50 via-indigo-50 to-white px-4 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(248,113,113,0.18),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(248,113,113,0.14),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(248,113,113,0.12),transparent_30%)]" />

        <div className="relative w-full max-w-md rounded-3xl border border-red-400/70 bg-white/95 p-6 text-center shadow-xl shadow-red-500/30 backdrop-blur dark:border-red-500/70 dark:bg-gray-900/90">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/90 text-2xl text-white shadow-md shadow-red-500/50">
            !
          </div>
          <h1 className="text-xl font-semibold tracking-wide text-red-900 dark:text-red-100">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-red-800 dark:text-red-200">{message}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-red-700/80 dark:text-red-300/80">
            You can try again or return home
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => reset()}
              className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            >
              <span className="mr-2 text-lg">&larr;</span>
              Back to Pokedex
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
