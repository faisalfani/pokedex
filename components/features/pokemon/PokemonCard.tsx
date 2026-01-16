"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getTypeColor } from "@/utils/typeColors";
import type { PokemonCardProps } from "./types/PokemonCard.types";

function getIdFromUrl(url: string) {
  const parts = url.split("/").filter(Boolean);
  const idStr = parts[parts.length - 1];
  const id = Number(idStr);
  return Number.isFinite(id) ? id : undefined;
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  const id = pokemon.id ?? getIdFromUrl(pokemon.url);
  const imageUrl = id
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
    : undefined;

  const [type, setType] = useState<string>(pokemon.types?.[0] ?? "normal");
  const [types, setTypes] = useState<string[]>(pokemon.types ?? []);

  useEffect(() => {
    if (pokemon.types && pokemon.types.length > 0) {
      setType(pokemon.types[0]);
      setTypes(pokemon.types);
      return;
    }

    if (!pokemon.url) return;
    fetch(pokemon.url)
      .then((r) => r.json())
      .then((data) => {
        const primaryType = data.types?.[0]?.type?.name || "normal";
        const allTypes = (data.types ?? []).map(
          (t: { type: { name: string } }) => t.type.name
        );
        setType(primaryType);
        setTypes(allTypes);
      })
      .catch(() => setType("normal"));
  }, [pokemon.url, pokemon.types]);

  const typeClass = getTypeColor(type);

  return (
    <Link
      href={`/pokemon/${pokemon.name}`}
      className={`group relative overflow-hidden rounded-2xl border ${typeClass} p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-xl`}
    >
      <div className="absolute inset-0 opacity-30 blur-2xl mix-blend-overlay" />
      <div className="flex items-start justify-between">
        <span className="rounded-full bg-white/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gray-800 shadow-sm backdrop-blur dark:text-gray-900">
          #{id?.toString().padStart(3, "0") ?? "???"}
        </span>
        <span className="text-xs font-semibold uppercase">{type}</span>
      </div>

      <div className="relative mx-auto mt-3 h-24 w-24 sm:h-28 sm:w-28">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={pokemon.name}
            fill
            sizes="120px"
            className="object-contain drop-shadow-md transition duration-200 group-hover:scale-105"
            priority={false}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded text-opacity-50">
            No Image
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-col items-center gap-2 text-center">
        <div className="text-sm font-semibold capitalize sm:text-base">
          {pokemon.name}
        </div>
        {types.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1">
            {types.map((t) => (
              <span
                key={t}
                className="rounded-full bg-white/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gray-800 backdrop-blur dark:text-gray-900"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
