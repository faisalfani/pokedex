"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { usePokemonDetail } from "@/features/pokemon/hooks/usePokemonDetail";
import BaseStatsChart from "@/components/features/pokemon/BaseStatsChart";
import { getTypeColor } from "@/utils/typeColors";
import PokemonDetailSkeleton from "@/components/features/pokemon/PokemonDetailSkeleton";
import InfoCard from "@/components/features/pokemon/InfoCard";
import StatBar from "@/components/features/pokemon/StatBar";

export default function PokemonPage() {
  const params = useParams();
  const name = params?.name as string;

  const { data, isLoading, error } = usePokemonDetail(name);

  if (isLoading) {
    return <PokemonDetailSkeleton />;
  }

  if (error || !data) {
    return (
      <main className="min-h-screen bg-linear-to-b from-blue-50 via-indigo-50 to-white px-4 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(248,113,113,0.18),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(248,113,113,0.14),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(248,113,113,0.12),transparent_30%)]" />

          <div className="relative w-full max-w-md rounded-3xl border border-red-400/70 bg-white/95 p-6 text-center shadow-xl shadow-red-500/30 backdrop-blur dark:border-red-500/70 dark:bg-gray-900/90">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/90 text-2xl text-white shadow-md shadow-red-500/50">
              !
            </div>
            <h1 className="text-xl font-semibold tracking-wide text-red-900 dark:text-red-100">
              Pokemon not found
            </h1>
            <p className="mt-2 text-sm text-red-800 dark:text-red-200">
              {error instanceof Error
                ? error.message
                : `Could not find Pokemon "${name}" in the Pokedex.`}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-red-700/80 dark:text-red-300/80">
              Check the name or try another search
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              <span className="mr-2 text-lg">&larr;</span>
              Back to Pokedex
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const primaryType = data.types?.[0]?.name || "normal";
  const typeClass = getTypeColor(primaryType);
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png`;
  const heightInMeters = data.height ? (data.height / 10).toFixed(1) : null;
  const weightInKg = data.weight ? (data.weight / 10).toFixed(1) : null;
  const paddedId = String(data.id).padStart(3, "0");

  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50 via-indigo-50 to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(79,70,229,0.12),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.1),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.1),transparent_30%)]" />

        <header className="sticky top-0 z-20 border-b border-white/60 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-900/80">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg">
                ✦
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-indigo-500">Pokedex</div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">Kanto Collection</h1>
              </div>
            </div>
            <nav className="flex items-center gap-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
              <Link
                className="rounded-full px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                href="/#pokedex"
              >
                Explore
              </Link>
              <a
                href="https://pokeapi.co/"
                className="rounded-full bg-gray-900 px-4 py-2 text-white shadow hover:bg-gray-800 dark:bg-white dark:text-gray-900"
                target="_blank"
                rel="noreferrer"
              >
                API
              </a>
            </nav>
          </div>
        </header>

        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-10 pt-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            >
              <span className="text-lg">&larr;</span>
              <span>Back to Pokedex</span>
            </Link>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-600 dark:text-gray-300">
              Pokedex Entry
            </span>
          </div>

          <section
            className={`relative overflow-hidden rounded-3xl border ${typeClass} p-4 shadow-xl shadow-black/30 sm:p-10`}
          >
          {/* Background embellishments */}
            <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-screen">
              <div className="absolute -left-24 top-10 h-72 w-72 rounded-full border border-white/20" />
              <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full border border-white/10" />
            </div>
          <div className="pointer-events-none absolute -right-6 -top-10 h-64 w-64 text-7xl font-black uppercase tracking-[0.2em] text-white/10 sm:-right-10 sm:-top-8 sm:h-80 sm:w-80 sm:text-8xl">
            {data.name}
          </div>

            <div className="relative grid gap-8 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.1fr)]">
            {/* Left: artwork */}
            <div className="relative flex items-center justify-center">
              <div className="absolute -left-6 top-6 hidden text-5xl font-black tracking-[0.15em] text-black/15 sm:block">
                #{paddedId}
              </div>

              <div className="relative h-56 w-56 sm:h-72 sm:w-72">
                <div className="absolute inset-4 rounded-full bg-black/20/70 blur-xl" />
                <Image
                  src={imageUrl}
                  alt={data.name}
                  fill
                  priority
                  className="object-contain drop-shadow-xl drop-shadow-black/40"
                />
              </div>

              <div className="pointer-events-none absolute -left-10 bottom-6 origin-left -rotate-90 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50 sm:-left-16">
                National Pokedex
              </div>
            </div>

            {/* Right: info */}
            <div className="flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-600">
                      No. {paddedId}
                    </p>
                    <h1 className="mt-1 text-3xl font-black capitalize tracking-wide text-gray-900 sm:text-4xl">
                      {data.name}
                    </h1>
                  </div>
                  <div className="flex flex-col items-end gap-3 text-right">
                    <div className="flex flex-wrap justify-end gap-2">
                        {data.types.map((type) => (
                          <span
                            key={type.name}
                            className="inline-flex items-center rounded-full bg-black/30 px-3 py-1 text-xs font-semibold capitalize text-white shadow-sm backdrop-blur"
                          >
                            {type.name}
                          </span>
                        ))}
                    </div>
                    <button className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/20 text-sm text-white/90 backdrop-blur transition hover:bg-black/30">
                      ♥
                    </button>
                  </div>
                </div>

                <p className="max-w-md text-sm leading-relaxed text-gray-700">
                  A powerful {primaryType} type Pokemon. Known for its fierce
                  presence in battle and iconic appearance, it is loved by
                  Trainers all around the world.
                </p>

                <div className="grid grid-cols-2 gap-3 text-sm sm:max-w-xs">
                  {heightInMeters && (
                    <InfoCard label="Height" value={`${heightInMeters} m`} />
                  )}
                  {weightInKg && (
                    <InfoCard label="Weight" value={`${weightInKg} kg`} />
                  )}
                </div>
              </div>

              {data.stats &&
                data.stats.length > 0 && (
                  <div className="grid gap-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.3fr)]">
                    <div className="rounded-2xl border border-white/60 bg-white/80 p-4 text-gray-900 shadow-sm shadow-black/10 backdrop-blur">
                      <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-600">
                        Base Stats Radar
                      </h2>
                      <div className="h-56">
                        <BaseStatsChart
                          stats={data.stats.map((stat) => ({
                            name: stat.name,
                            base_stat: stat.base_stat,
                          }))}
                        />
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/60 bg-white/80 p-4 text-gray-900 shadow-sm shadow-black/10 backdrop-blur">
                      <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-600">
                        Detailed Stats
                      </h2>
                      <div className="space-y-3">
                        {data.stats.map((stat) => (
                          <StatBar key={stat.name} stat={stat} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
            </div>
          </div>
          </section>
        </div>
      </div>
    </main>
  );
}