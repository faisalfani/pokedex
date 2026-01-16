"use client";

import type { InfoCardProps } from "./types/InfoCard.types";

export default function InfoCard({ label, value }: InfoCardProps) {
  return (
    <div className="rounded-xl border border-white/60 bg-white/80 p-4 text-center shadow-sm shadow-black/10 backdrop-blur">
      <div className="text-[11px] uppercase tracking-wide text-gray-600">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold text-gray-900">{value}</div>
    </div>
  );
}
