"use client";

/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Interactive SVG paths need explicit roles; HTML buttons cannot be SVG children. */

import { useId, useState } from "react";
import { Card, CardBody, CardFooter } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { municipalityMapRegions } from "@/features/municipalities/data/municipality-map-paths";
import { MunicipalitySchoolDirectory } from "@/features/municipalities/components/municipality-school-directory";
import type { MunicipalityExplorerProps } from "@/features/municipalities/types";

const numberFormat = new Intl.NumberFormat("en-PH");

export function MunicipalityExplorer({
  layout = "split",
  municipalities,
  educationUrl,
  schoolLevelSourceUrl,
  labels,
}: MunicipalityExplorerProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const instanceId = useId();
  const detailsId = `${instanceId}-details`;
  const shadowId = `${instanceId}-shadow`;
  const selected = municipalities.find((municipality) => municipality.id === selectedId);
  const population =
    selected?.population ?? municipalities.reduce((sum, item) => sum + item.population, 0);
  const barangays =
    selected?.barangayCount ?? municipalities.reduce((sum, item) => sum + item.barangayCount, 0);
  const schools =
    selected?.schools ?? municipalities.flatMap((municipality) => municipality.schools);
  const centered = layout === "centered";

  return (
    <Card className={`${centered ? "" : "mt-8"} overflow-hidden`}>
      <div className={centered ? "" : "grid lg:grid-cols-[1.3fr_1fr]"}>
        <div
          className={`flex min-w-0 flex-col border-b border-slate-200 bg-blue-50/50 p-5 sm:p-8 ${centered ? "" : "lg:border-r lg:border-b-0"}`}
        >
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold">{labels.map}</p>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              disabled={!centered && !selected}
              aria-pressed={!selected}
              className={`min-h-11 rounded-lg px-3 text-sm font-medium hover:bg-blue-100 disabled:invisible ${centered && !selected ? "bg-brand-blue text-white hover:bg-blue-900" : "underline underline-offset-4"}`}
            >
              {labels.overview}
            </button>
          </div>
          <svg
            viewBox="0 0 1000 1000"
            role="group"
            aria-labelledby={`${instanceId}-map-title`}
            aria-describedby={`${instanceId}-map-description`}
            className={`municipality-map mx-auto my-auto block w-full overflow-visible ${centered ? "max-w-[440px]" : "max-w-[390px]"}`}
          >
            <title id={`${instanceId}-map-title`}>{labels.map}</title>
            <desc id={`${instanceId}-map-description`}>{labels.mapDescription}</desc>
            <defs>
              <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow
                  dx="0"
                  dy="8"
                  stdDeviation="8"
                  floodColor="#0B1F3A"
                  floodOpacity="0.18"
                />
              </filter>
            </defs>
            <g aria-hidden="true" pointerEvents="none" fill="#1E436D" transform="translate(18,18)">
              {municipalityMapRegions.map((region) => (
                <path key={region.id} d={region.path} />
              ))}
            </g>
            {municipalityMapRegions.map((region) => (
              <path
                key={region.id}
                d={region.path}
                fill={region.color}
                stroke="white"
                strokeWidth="3"
                filter={`url(#${shadowId})`}
                role="button"
                tabIndex={0}
                aria-label={region.name}
                aria-pressed={selectedId === region.id}
                aria-controls={detailsId}
                data-selected={selectedId === region.id}
                data-hovered={hoveredId === region.id}
                className="municipality-map-region"
                onClick={() => setSelectedId(region.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedId(region.id);
                  }
                }}
                onMouseEnter={() => setHoveredId(region.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(region.id)}
                onBlur={() => setHoveredId(null)}
              >
                <title>{region.name}</title>
              </path>
            ))}
            <g
              aria-hidden="true"
              pointerEvents="none"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {municipalityMapRegions
                .filter((region) => region.id === (hoveredId ?? selectedId))
                .map((region) => (
                  <g key={region.id} transform={`translate(${region.labelX},${region.labelY})`}>
                    <rect x="-105" y="-27" width="210" height="54" rx="12" fill="#012168" />
                    <text fill="white" fontSize="26" fontWeight="600">
                      {region.name}
                    </text>
                  </g>
                ))}
            </g>
          </svg>
          <p className="mt-3 text-center text-xs leading-5 text-slate-500">{labels.mapNote}</p>
        </div>
        <div className={`min-w-0 p-5 sm:p-8 ${centered ? "text-center" : ""}`}>
          <h3 className="text-lg font-semibold">{labels.list}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">{labels.select}</p>
          <ul
            className={
              centered
                ? "mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8"
                : "mt-5 space-y-1"
            }
          >
            {municipalities.map((municipality) => (
              <li key={municipality.id}>
                <button
                  type="button"
                  aria-pressed={selectedId === municipality.id}
                  aria-controls={detailsId}
                  onClick={() => setSelectedId(municipality.id)}
                  onMouseEnter={() => setHoveredId(municipality.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(municipality.id)}
                  onBlur={() => setHoveredId(null)}
                  className={`flex min-h-12 w-full items-center gap-3 rounded-lg border py-3 transition-colors ${centered ? "justify-center px-2 text-center" : "px-4 text-left"} ${selectedId === municipality.id ? "border-brand-blue bg-brand-blue text-white" : `${centered ? "border-slate-200" : "border-transparent"} text-brand-blue hover:border-blue-100 hover:bg-blue-50`}`}
                >
                  {!centered && (
                    <Icon
                      name="pin"
                      className={`size-5 shrink-0 ${selectedId === municipality.id ? "text-brand-yellow" : "text-slate-400"}`}
                    />
                  )}
                  <span className={`flex-1 font-semibold ${centered ? "text-sm" : "text-base"}`}>
                    {municipality.name}
                  </span>
                  {selectedId === municipality.id && (
                    <span
                      className={centered ? "sr-only" : "text-xs font-medium text-brand-yellow"}
                    >
                      {labels.selected}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
          <output className="sr-only" aria-live="polite" aria-atomic="true">
            {selected ? `${selected.name}. ${labels.announcement}` : labels.province}
          </output>
        </div>
      </div>
      <CardBody id={detailsId} className="border-t border-slate-200 sm:p-8">
        <div className={centered ? "" : "grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-10"}>
          <div className={centered && selected ? "grid gap-8 lg:grid-cols-2" : ""}>
            <div>
              <p className="text-xs font-semibold tracking-widest text-slate-500 uppercase">
                {labels.profile}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">
                {selected?.name ?? labels.province}
              </h3>
              <dl className="mt-6 grid grid-cols-2 gap-5">
                <div className="border-l-2 border-brand-yellow pl-4">
                  <dt className="text-sm text-slate-600">{labels.population}</dt>
                  <dd className="mt-1 text-3xl font-bold tracking-tight">
                    {numberFormat.format(population)}
                  </dd>
                  <dd className="mt-1 text-xs text-slate-500">{labels.census}</dd>
                </div>
                <div className="border-l-2 border-brand-yellow pl-4">
                  <dt className="text-sm text-slate-600">{labels.barangays}</dt>
                  <dd className="mt-1 text-3xl font-bold tracking-tight">
                    {numberFormat.format(barangays)}
                  </dd>
                  <dd className="mt-1 text-xs text-slate-500">{labels.barangayDate}</dd>
                </div>
              </dl>
              {!selected && (
                <p className="mt-5 text-sm leading-6 text-slate-500">{labels.overviewNote}</p>
              )}
            </div>
            {selected && (
              <div
                className={
                  centered
                    ? "border-t border-slate-100 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                    : "mt-6 border-t border-slate-100 pt-6"
                }
              >
                <h4 className="text-sm font-semibold">{labels.officials}</h4>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {selected.officials.map((official) => (
                    <div key={official.id}>
                      <p className="text-xs text-slate-500">{official.role}</p>
                      <p className="mt-1 text-sm leading-6 font-semibold">{official.name}</p>
                      <a
                        href={official.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-xs text-slate-500 hover:text-brand-blue hover:underline"
                      >
                        {labels.source}
                        <Icon name="external" className="size-3" />
                      </a>
                    </div>
                  ))}
                </div>
                {selected.note && (
                  <p className="mt-3 text-xs leading-5 text-slate-500">{selected.note}</p>
                )}
              </div>
            )}
          </div>
          <div
            className={
              centered
                ? "mt-8 border-t border-slate-200 pt-8"
                : "border-t border-slate-100 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
            }
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className={centered ? "text-xl font-semibold" : "text-sm font-semibold"}>
                  {labels.schools}
                </h3>
                <p className="text-2xl font-bold tracking-tight text-brand-blue">
                  {numberFormat.format(schools.length)}
                </p>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-500">{labels.schoolsNote}</p>
              <p className="mt-2 text-xs leading-5 text-slate-500">{labels.schoolsChecked}</p>
              {centered ? (
                <>
                  <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-500">
                    {labels.schoolLevelsNote}
                  </p>
                  <MunicipalitySchoolDirectory
                    key={selected?.id ?? "province"}
                    schools={schools}
                    labels={labels}
                  />
                </>
              ) : (
                <details key={selected?.id ?? "province"} className="mt-3">
                  <summary className="cursor-pointer py-3 text-sm font-semibold">
                    {labels.schoolList}
                  </summary>
                  {/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Keyboard users need to focus this bounded list to scroll it. */}
                  <ul
                    className="max-h-64 overflow-y-auto overscroll-contain divide-y divide-slate-100 pr-2"
                    tabIndex={0}
                    aria-label={labels.schoolList}
                  >
                    {schools.map((school) => (
                      <li
                        key={school.id}
                        className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3"
                      >
                        <span className="text-sm leading-6">{school.name}</span>
                        <span className="text-xs text-slate-500">
                          {labels.schoolId}: {school.id}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {/* oxlint-enable jsx-a11y/no-noninteractive-tabindex */}
                </details>
              )}
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                <a
                  href={educationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline"
                >
                  {labels.education}
                  <Icon name="external" className="size-3" />
                </a>
                {centered && (
                  <a
                    href={schoolLevelSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline"
                  >
                    {labels.schoolLevelSource}
                    <Icon name="external" className="size-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardBody>
      {selected && (
        <CardFooter className="sm:px-8">
          <a
            href={selected.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-2 text-xs font-medium text-slate-600 hover:text-brand-blue hover:underline"
          >
            {labels.statisticsSource}
            <Icon name="external" className="size-3" />
          </a>
        </CardFooter>
      )}
    </Card>
  );
}
