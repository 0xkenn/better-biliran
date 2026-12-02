import type { PopulationChartProps } from "@/features/statistics/types";

export function PopulationChart({ values, label }: PopulationChartProps) {
  const rows = [...values].sort((a, b) => a.year - b.year);
  const number = new Intl.NumberFormat("en-PH");
  const step = 10_000;
  const minimum = Math.floor(Math.min(...rows.map((row) => row.value)) / step) * step - step;
  const maximum = Math.ceil(Math.max(...rows.map((row) => row.value)) / step) * step;
  const firstYear = rows[0].year;
  const yearRange = Math.max(1, rows[rows.length - 1].year - firstYear);
  const points = rows.map((row) => ({
    ...row,
    x: ((row.year - firstYear) / yearRange) * 100,
    y: ((maximum - row.value) / (maximum - minimum)) * 100,
  }));
  const ticks = Array.from(
    { length: (maximum - minimum) / step + 1 },
    (_, index) => maximum - index * step,
  );

  return (
    <figure aria-label={label}>
      <div aria-hidden="true" className="relative mt-2 mr-1 mb-9 ml-16 h-64">
        {ticks.map((tick) => (
          <div
            key={tick}
            className="absolute inset-x-0 border-t border-slate-200"
            style={{ top: `${((maximum - tick) / (maximum - minimum)) * 100}%` }}
          >
            <span className="absolute right-full -translate-y-1/2 pr-3 text-xs tabular-nums text-slate-500">
              {number.format(tick)}
            </span>
          </div>
        ))}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          focusable="false"
        >
          <polyline
            points={points.map((point) => `${point.x},${point.y}`).join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
        {points.map((point, index) => (
          <div key={point.year}>
            <span
              className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand-blue bg-brand-yellow"
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            />
            <span
              className={`absolute -translate-y-full pb-3 text-xs font-semibold tabular-nums ${index === 0 ? "" : index === points.length - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            >
              {number.format(point.value)}
            </span>
            <span
              className={`absolute top-full pt-3 text-xs text-slate-500 ${index === 0 ? "" : index === points.length - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
              style={{ left: `${point.x}%` }}
            >
              {point.year}
            </span>
          </div>
        ))}
      </div>
      <dl className="sr-only">
        {rows.map((row) => (
          <div key={row.year}>
            <dt>{row.year}</dt>
            <dd>{number.format(row.value)}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
