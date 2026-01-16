"use client";

import Skeleton from "@/components/ui/Skeleton";

export default function PokemonDetailSkeleton() {
  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50 via-indigo-50 to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(79,70,229,0.12),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.1),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.1),transparent_30%)]" />

        <header className="sticky top-0 z-20 border-b border-white/60 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-900/80">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg" />
              <div className="space-y-1">
                <div className="h-3 w-20 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-700" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-16 rounded-full bg-gray-200 dark:bg-gray-800" />
              <div className="h-8 w-20 rounded-full bg-gray-900/80 dark:bg-white/20" />
            </div>
          </div>
        </header>

        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-10 pt-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Skeleton className="h-9 w-40 rounded-full" />
            <Skeleton className="h-3 w-28" />
          </div>

          <section className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white/80 p-4 shadow-xl shadow-black/10 sm:p-10 dark:border-gray-800 dark:bg-gray-900/80">
            <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-screen">
              <div className="absolute -left-24 top-10 h-72 w-72 rounded-full border border-white/40" />
              <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full border border-white/20" />
            </div>

            <div className="relative grid gap-8 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.1fr)]">
              <div className="relative flex items-center justify-center">
                <Skeleton className="absolute -left-6 top-6 hidden h-6 w-20 rounded sm:block" />
                <Skeleton className="relative h-56 w-56 rounded-full sm:h-72 sm:w-72" />
              </div>

              <div className="flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-2">
                      <Skeleton className="h-3 w-24" />
                      <Skeleton className="h-7 w-40" />
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      <div className="flex flex-wrap justify-end gap-2">
                        <Skeleton className="h-6 w-16 rounded-full" />
                        <Skeleton className="h-6 w-14 rounded-full" />
                      </div>
                      <Skeleton className="h-9 w-9 rounded-full" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Skeleton className="h-3 w-56" />
                    <Skeleton className="h-3 w-40" />
                    <Skeleton className="h-3 w-32" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:max-w-xs">
                    <Skeleton className="h-16" />
                    <Skeleton className="h-16" />
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.3fr)]">
                  <Skeleton className="h-40 rounded-2xl" />
                  <Skeleton className="h-40 rounded-2xl" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
