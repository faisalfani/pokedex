"use client";

import type { StatBarProps } from "./types/StatBar.types";

export default function StatBar({ stat }: StatBarProps) {
  const label =
    stat.name === "hp"
      ? "HP"
      : stat.name === "attack"
        ? "ATK"
        : stat.name === "defense"
          ? "DEF"
          : stat.name === "special-attack"
            ? "SP.ATK"
            : stat.name === "special-defense"
              ? "SP.DEF"
              : "SPD";

  const color =
    stat.base_stat < 50
      ? "bg-red-500"
      : stat.base_stat < 75
        ? "bg-yellow-500"
        : stat.base_stat < 100
          ? "bg-blue-500"
          : "bg-green-500";

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="w-20 capitalize text-gray-700">{label}</span>
        <span className="text-right font-semibold text-gray-900">
          {stat.base_stat}
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div
          className={`h-2 rounded-full ${color}`}
          style={{ width: `${Math.min(100, (stat.base_stat / 200) * 100)}%` }}
        />
      </div>
    </div>
  );
}
