import Image from "next/image";
import Link from "next/link";
import PokemonList from "@/components/features/pokemon/PokemonList";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50 via-indigo-50 to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(79,70,229,0.18),transparent_25%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.16),transparent_25%),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.14),transparent_25%)]" />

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
              <Link className="rounded-full px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800" href="#pokedex">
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

        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-12 pt-10 sm:flex-row sm:items-center sm:gap-12">
          <div className="flex-1 space-y-4">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm backdrop-blur dark:bg-gray-800/70 dark:text-indigo-200">
              Live Pokedex • Powered by PokeAPI
            </p>
            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl dark:text-white">
              Catch, discover, and track your favorite Pokemon in a modern Pokedex.
            </h2>
            <p className="max-w-2xl text-sm text-gray-600 dark:text-gray-300">
              Browse every Pokemon with rich visuals, instant search, and elegant stats. Optimized for mobile and desktop with type-based theming.
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
              <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm backdrop-blur dark:bg-gray-800/80">Live Search</span>
              <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm backdrop-blur dark:bg-gray-800/80">Infinite Scroll</span>
              <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm backdrop-blur dark:bg-gray-800/80">Type Colors</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#pokedex"
                className="rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-700"
              >
                Explore Pokedex
              </Link>
              <a
                href="https://pokeapi.co/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-800 transition hover:-translate-y-0.5 hover:shadow dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              >
                View API
              </a>
            </div>
          </div>

          <div className="relative flex-1">
            <div className="relative overflow-hidden rounded-3xl bg-white/90 p-6 shadow-2xl backdrop-blur dark:bg-gray-900/80">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(79,70,229,0.15),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(16,185,129,0.18),transparent_25%)]" />
              <div className="relative space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gray-500 dark:text-gray-400">Featured</p>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Starter Squad</h3>
                  </div>
                  <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-gray-900">
                    Gen 1
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {["bulbasaur", "charmander", "squirtle"].map((name) => (
                    <Link
                      key={name}
                      href={`/pokemon/${name}`}
                      className="group relative overflow-hidden rounded-2xl bg-white/90 p-3 text-center shadow transition hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800"
                    >
                      <div className="absolute inset-0 bg-linear-to-br from-indigo-500/10 via-transparent to-emerald-400/10" />
                      <div className="relative mx-auto mb-2 h-16 w-16">
                        <Image
                          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${name === "bulbasaur" ? 1 : name === "charmander" ? 4 : 7}.png`}
                          alt={name}
                          width={64}
                          height={64}
                          className="h-full w-full object-contain drop-shadow-md transition group-hover:scale-105"
                        />
                      </div>
                      <div className="relative text-sm font-semibold capitalize text-gray-800 dark:text-white">
                        {name}
                      </div>
                      <div className="relative mt-1 text-[11px] uppercase tracking-wide text-gray-500 dark:text-gray-400">
                        Starter
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div id="pokedex" className="mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">All Pokemon</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Search, filter, and explore the full list.</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-gray-600 shadow-sm backdrop-blur dark:bg-gray-800/80 dark:text-gray-300">
            Live data • Infinite scroll • Type-aware cards
          </div>
        </div>
        <PokemonList />
      </div>
    </main>
  );
}
