import type { MunicipalitySchoolDirectoryProps } from "@/features/municipalities/types";

export function MunicipalitySchoolDirectory({ schools, labels }: MunicipalitySchoolDirectoryProps) {
  const hasIntegrated = schools.some((school) => school.level === "integrated");
  return (
    <div className={`mt-6 grid gap-5 md:grid-cols-2 ${hasIntegrated ? "xl:grid-cols-3" : ""}`}>
      {(["elementary", "secondary", "integrated"] as const)
        .filter((level) => level !== "integrated" || hasIntegrated)
        .map((level) => {
          const group = schools.filter((school) => school.level === level);
          return (
            <section
              key={level}
              aria-label={labels[level]}
              className="min-w-0 overflow-hidden rounded-xl border border-slate-200"
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-blue-50/60 px-5 py-4">
                <h4 className="text-base font-semibold">{labels[level]}</h4>
                <span className="rounded-full bg-brand-blue px-3 py-1 text-sm font-semibold text-white">
                  {group.length}
                </span>
              </div>
              {group.length > 0 ? (
                <>
                  {/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- The bounded school list must be keyboard-scrollable. */}
                  <ul
                    tabIndex={0}
                    aria-label={labels[level]}
                    className="max-h-80 overflow-y-auto overscroll-contain divide-y divide-slate-100 px-5"
                  >
                    {group.map((school) => (
                      <li key={school.id} className="py-4">
                        <p className="text-sm font-medium leading-6">{school.name}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {labels.schoolId}: {school.id}
                        </p>
                      </li>
                    ))}
                  </ul>
                  {/* oxlint-enable jsx-a11y/no-noninteractive-tabindex */}
                </>
              ) : (
                <p className="px-5 py-6 text-sm leading-6 text-slate-500">{labels.noSchools}</p>
              )}
            </section>
          );
        })}
    </div>
  );
}
