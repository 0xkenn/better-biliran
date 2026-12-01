import Link from "next/link";
import { OfficialCard } from "@/components/cards/official-card";
import { Icon } from "@/components/ui/icon";
import { collection } from "@/features/home/data/home-data";
import { getSource, leaders, municipalities } from "@/lib/public-data";
import { getTranslations } from "@/lib/i18n";

export async function GovernmentSection() {
  const t = await getTranslations();
  const roles = [
    t("home.government.governor"),
    t("home.government.viceGovernor"),
    t("home.government.representative"),
  ];

  return (
    <div className="border-y border-slate-200 bg-[#f6f8fc]">
      <section
        id="government"
        aria-labelledby="government-heading"
        className="page-container pt-14 sm:pt-18"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2
            id="government-heading"
            className="text-2xl leading-8 font-semibold tracking-tight text-slate-900"
          >
            {t("home.government.heading")}
          </h2>
          <Link
            href="/government"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline"
          >
            <Icon name="arrow" className="size-4" />
            {t("government.viewAll")}
          </Link>
        </div>
        <div className="card-grid md:grid-cols-2">
          {leaders.slice(0, 2).map((leader, index) => (
            <OfficialCard
              key={leader.id}
              name={leader.name}
              position={roles[index]}
              contact={leader.contact}
              compact
            />
          ))}
        </div>
        <p className="mt-4 text-xs leading-6 text-slate-500">
          {t("home.government.checked", { date: collection.checkedAt })}
        </p>
      </section>

      <section
        id="municipalities"
        aria-labelledby="municipalities-heading"
        className="page-container py-14 sm:py-18"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">{t("home.municipalities.eyebrow")}</p>
            <h2 id="municipalities-heading" className="section-heading mt-3">
              {t("home.municipalities.heading")}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {t("home.municipalities.description")}
            </p>
          </div>
          <p className="max-w-44 text-xs leading-5 text-slate-500">
            {t("home.municipalities.instruction")}
          </p>
        </div>
        <div className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {municipalities.map((municipality, index) => (
            <details key={municipality.name} className="card-surface group open:border-brand-blue">
              <summary className="flex min-h-20 cursor-pointer list-none items-center gap-3 rounded-xl p-6 hover:bg-blue-50/50 [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-xs text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="card-title flex-1">{municipality.name}</h3>
                <Icon
                  name="chevron"
                  className="size-4 text-slate-400 transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="space-y-5 border-t border-slate-200 p-6">
                {municipality.officials.map((official) => (
                  <div key={official.id}>
                    <p className="text-[11px] font-medium text-slate-500">
                      {official.position === "Municipal Mayor"
                        ? t("home.municipalities.mayor")
                        : t("home.municipalities.viceMayor")}
                    </p>
                    <p className="mt-1 text-sm leading-6 font-semibold">{official.name}</p>
                    <a
                      href={
                        getSource(
                          official.id === "jake-espina"
                            ? "up-ait-kawayan-partnership-2026"
                            : official.sourceIds[0],
                        ).url
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 text-xs text-slate-500 hover:text-brand-blue hover:underline"
                    >
                      {t("home.municipalities.source")}
                      <Icon name="external" className="size-3" />
                    </a>
                  </div>
                ))}
                {municipality.name === "Kawayan" && (
                  <p className="border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">
                    {t("home.municipalities.correction")}
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
        <p className="mt-4 text-xs leading-6 text-slate-500">{t("home.municipalities.note")}</p>
      </section>
    </div>
  );
}
