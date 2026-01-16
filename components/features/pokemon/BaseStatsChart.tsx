"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import type { ApexOptions } from "apexcharts";
import type { BaseStatsChartProps } from "./types/BaseStatsChart.types";
import type { PokemonStat } from "@/features/pokemon/types/pokemon";

const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const labels = ["HP", "ATK", "DEF", "SP.ATK", "SP.DEF", "SPD"];

function normalize(stats: PokemonStat[]) {
  const order = [
    "hp",
    "attack",
    "defense",
    "special-attack",
    "special-defense",
    "speed",
  ];
  return order.map((key) => {
    const found = stats.find((s) => s.name === key);
    return found ? found.base_stat : 0;
  });
}

export default function BaseStatsChart({ stats }: BaseStatsChartProps) {
  const [mode, setMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const update = (e: MediaQueryListEvent | MediaQueryList) => {
      setMode(e.matches ? "dark" : "light");
    };
    update(mq);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const series = useMemo(
    () => [{ name: "Base Stats", data: normalize(stats) }],
    [stats]
  );

  const labelColors = mode === "dark" ? Array(6).fill("#E5E7EB") : Array(6).fill("#1F2937");
  const gridColor = mode === "dark" ? "rgba(148,163,184,0.25)" : "rgba(148,163,184,0.35)";

  const options: ApexOptions = useMemo(
    () => ({
      chart: {
        type: "radar",
        toolbar: { show: false },
        animations: { easing: "easeinout", speed: 450 },
        foreColor: mode === "dark" ? "#E5E7EB" : "#1F2937",
      },
      labels,
      dataLabels: { enabled: false },
      stroke: { width: 2, colors: ["#6366F1"] },
      fill: {
        type: "gradient",
        gradient: {
          shade: "light",
          type: "vertical",
          gradientToColors: ["#22C55E"],
          stops: [0, 100],
          opacityFrom: 0.65,
          opacityTo: 0.2,
        },
      },
      markers: {
        size: 4,
        colors: [mode === "dark" ? "#0B1220" : "#fff"],
        strokeColors: "#22C55E",
        strokeWidth: 2,
      },
      yaxis: {
        show: false,
        min: 0,
        max: 200,
      },
      xaxis: {
        labels: {
          style: {
            colors: labelColors as string[],
            fontSize: "12px",
            fontWeight: 700,
          },
        },
      },
      grid: {
        show: true,
        borderColor: gridColor,
        strokeDashArray: 4,
      },
      theme: { mode },
      tooltip: {
        y: {
          formatter: (val: number) => `${val}`,
        },
      },
    }),
    [gridColor, labelColors, mode]
  );

  return (
    <div className="flex h-full w-full items-center justify-center">
      <ApexChart type="radar" height={260} series={series} options={options} />
    </div>
  );
}
