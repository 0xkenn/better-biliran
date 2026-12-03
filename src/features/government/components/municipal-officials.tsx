import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { GovernmentSectionHeading } from "@/features/government/components/government-section-heading";
import { municipalDirectories } from "@/features/government/data/municipal-directory-data";
import { getTranslations } from "@/lib/i18n";

export async function MunicipalOfficials() {
  const t = await getTranslations();
  return (
    <section
      id="municipalities"
      aria-labelledby="municipal-officials-heading"
      className="page-container py-14 sm:py-18"
    >
      <GovernmentSectionHeading
        id="municipal-officials-heading"
        icon="pin"
        badge={t("government.municipalitiesBadge")}
        title={t("government.municipalitiesHeading")}
        description={t("government.municipalitiesDescription")}
      />
      <div className="card-grid sm:grid-cols-2 lg:grid-cols-4">
        {municipalDirectories.map((municipality) => (
          <Link
            key={municipality.slug}
            href={`/government/${municipality.slug}`}
            className="card-surface group flex items-center gap-3 px-5 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
          >
            <Icon name="building" className="size-5 shrink-0 text-brand-blue" />
            <h3 className="flex-1 text-base font-semibold text-slate-900">{municipality.name}</h3>
            <Icon
              name="arrow"
              className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
