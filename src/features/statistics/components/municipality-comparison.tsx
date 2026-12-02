"use client";

import { useId, useState } from "react";
import { StatisticBars } from "@/features/statistics/components/statistic-bars";
import type { MunicipalityComparisonProps } from "@/features/statistics/types";

export function MunicipalityComparison({ rows, labels }: MunicipalityComparisonProps) {
  const [metric, setMetric] = useState<"population" | "barangays" | "schools">("population");
  const descriptionId = useId();
  const number = new Intl.NumberFormat("en-PH");
  return (
    <div>
      <fieldset className="mb-5">
        <legend className="mb-3 text-sm font-medium">{labels.metric}</legend>
        <div className="flex flex-wrap gap-2">
          {(["population", "barangays", "schools"] as const).map((item) => (
            <label key={item} className="cursor-pointer">
              <input
                type="radio"
                name={descriptionId}
                value={item}
                checked={metric === item}
                onChange={() => setMetric(item)}
                aria-describedby={descriptionId}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-lg border border-slate-200 px-4 text-sm peer-checked:border-brand-blue peer-checked:bg-brand-blue peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#bd8300]">
                {labels[item]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p id={descriptionId} className="mb-6 text-sm leading-6 text-slate-500" aria-live="polite">
        {labels[`${metric}Note`]}
      </p>
      <StatisticBars
        rows={[...rows]
          .sort((a, b) => b[metric] - a[metric] || a.name.localeCompare(b.name))
          .map((row) => ({
            label: row.name,
            value: row[metric],
            displayValue: number.format(row[metric]),
          }))}
      />
    </div>
  );
}
