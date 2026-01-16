"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { usePokemonNames } from "@/features/pokemon/hooks/usePokemonNames";
import Skeleton from "@/components/ui/Skeleton";
import type { SearchBarProps } from "./types/SearchBar.types";

export default function SearchBar({
  onSearch,
  initialValue = "",
}: SearchBarProps) {
  const [value, setValue] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { data: namesData, isLoading } = usePokemonNames();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  const suggestions = useMemo(() => {
    const names = namesData || [];
    const q = value.trim().toLowerCase();
    if (!q || !names.length) return [] as string[];
    const starts = names.filter((n) => n.startsWith(q));
    const includes = names.filter(
      (n) => !n.startsWith(q) && n.includes(q)
    );
    return [...starts.slice(0, 8), ...includes.slice(0, 8 - starts.length)];
  }, [namesData, value]);

  useEffect(() => {
    setHighlight(0);
    setOpen(suggestions.length > 0 && value.trim().length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [suggestions.length]);

  const select = (name: string) => {
    setValue(name);
    setOpen(false);
    onSearch(name);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        className="flex w-full gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          onSearch(value.trim());
          setOpen(false);
        }}
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => {
            if (suggestions.length > 0) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (!open || suggestions.length === 0) return;
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setHighlight((h) => (h + 1) % suggestions.length);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setHighlight((h) =>
                h === 0 ? suggestions.length - 1 : h - 1
              );
            } else if (e.key === "Enter" && highlight >= 0) {
              e.preventDefault();
              select(suggestions[highlight]);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          placeholder="Search Pokemon..."
          className="flex-1 rounded-full border-2 border-gray-300 bg-white px-6 py-3 text-lg shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
        />
        <button
          type="submit"
          className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-blue-700 active:scale-95"
        >
          Search
        </button>
      </form>

      {open && isLoading && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border-2 border-gray-300 bg-white shadow-2xl dark:border-gray-600 dark:bg-gray-800">
          {Array.from({ length: 4 }).map((_, i) => (
            <li
              key={i}
              className="border-b border-gray-100 px-6 py-3 last:border-b-0 dark:border-gray-700"
            >
              <Skeleton className="h-3 w-32" />
            </li>
          ))}
        </ul>
      )}

      {open && !isLoading && suggestions.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border-2 border-gray-300 bg-white shadow-2xl dark:border-gray-600 dark:bg-gray-800">
          {suggestions.map((name, i) => (
            <li
              key={name}
              role="option"
              aria-selected={i === highlight}
              className={`cursor-pointer border-b border-gray-100 px-6 py-3 capitalize transition last:border-b-0 dark:border-gray-700 ${
                i === highlight
                  ? "bg-blue-100 font-semibold text-blue-900 dark:bg-blue-900 dark:text-blue-100"
                  : "hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700"
              }`}
              onClick={() => select(name)}
            >
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
