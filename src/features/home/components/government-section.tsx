import Link from "next/link";
import { OfficialCard } from "@/components/cards/official-card";
import { Icon } from "@/components/ui/icon";
import { collection } from "@/features/home/data/home-data";
import { leaders } from "@/lib/public-data";
import { MunicipalitiesSection } from "@/features/municipalities/components/municipalities-section";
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

      <MunicipalitiesSection />
    </div>
  );
}
