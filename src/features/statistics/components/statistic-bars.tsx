import type { StatisticBarsProps } from "@/features/statistics/types";

export function StatisticBars({ rows }: StatisticBarsProps) {
  const maximum = Math.max(1, ...rows.map((row) => row.value));
  return (
    <ul className="space-y-5">
      {rows.map((row) => (
        <li key={row.label}>
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
            <span className="text-slate-600">{row.label}</span>
            <span className="font-semibold tabular-nums">{row.displayValue}</span>
          </div>
          <div aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-blue-50">
            <div
              className="h-full rounded-full bg-brand-blue"
              style={{ width: `${(row.value / maximum) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
