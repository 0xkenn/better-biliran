import schools from "@/assets/data/education/schools.json";
import { MunicipalityExplorer } from "@/features/municipalities/components/municipality-explorer";
import { getMunicipalityProfiles } from "@/features/municipalities/data/municipality-profiles";
import { getTranslations } from "@/lib/i18n";
import { formatDate, getSource } from "@/lib/public-data";
import type { MunicipalitiesSectionProps } from "@/features/municipalities/types";

export async function MunicipalitiesSection({ layout = "split" }: MunicipalitiesSectionProps) {
  const t = await getTranslations();
  const profiles = await getMunicipalityProfiles();

  return (
    <section
      id="municipalities"
      aria-label={layout === "centered" ? t("home.municipalities.map") : undefined}
      aria-labelledby={layout === "split" ? "municipalities-heading" : undefined}
      className={
        layout === "centered" ? "page-container py-8 sm:py-10" : "page-container py-14 sm:py-18"
      }
    >
      {layout === "split" && (
        <>
          <p className="eyebrow">{t("home.municipalities.eyebrow")}</p>
          <h2 id="municipalities-heading" className="section-heading mt-3">
            {t("home.municipalities.heading")}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            {t("home.municipalities.description")}
          </p>
        </>
      )}
      <MunicipalityExplorer
        layout={layout}
        municipalities={profiles}
        educationUrl={getSource("deped-nid-biliran").url}
        schoolLevelSourceUrl={getSource("deped-masterlist-2020-2021").url}
        labels={{
          elementary: t("municipalities.elementary"),
          secondary: t("municipalities.secondary"),
          integrated: t("municipalities.integrated"),
          schoolLevelsNote: t("municipalities.schoolLevelsNote"),
          schoolLevelSource: t("municipalities.schoolLevelSource"),
          noSchools: t("municipalities.noSchools"),
          map: t("home.municipalities.map"),
          mapDescription: t("home.municipalities.mapDescription"),
          mapNote: t("home.municipalities.mapNote"),
          list: t("home.municipalities.list"),
          select: t("home.municipalities.instruction"),
          selected: t("home.municipalities.selected"),
          overview: t("home.municipalities.overview"),
          province: t("home.municipalities.province"),
          profile: t("home.municipalities.profile"),
          population: t("home.municipalities.population"),
          census: t("home.municipalities.census"),
          barangays: t("home.municipalities.barangays"),
          barangayDate: t("home.municipalities.barangayDate"),
          schools: t("home.municipalities.schools"),
          schoolList: t("home.municipalities.schoolList"),
          schoolId: t("home.municipalities.schoolId"),
          schoolsChecked: t("home.municipalities.schoolsChecked", {
            date: formatDate(schools.checkedAt),
          }),
          schoolsNote: t("home.municipalities.schoolsNote"),
          education: t("home.municipalities.education"),
          officials: t("home.municipalities.officials"),
          source: t("home.municipalities.source"),
          statisticsSource: t("home.municipalities.statisticsSource"),
          overviewNote: t("home.municipalities.overviewNote"),
          announcement: t("home.municipalities.announcement"),
        }}
      />
      <p className="mt-4 text-xs leading-6 text-slate-500">{t("home.municipalities.note")}</p>
    </section>
  );
}
