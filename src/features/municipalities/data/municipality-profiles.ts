import statistics from "@/assets/data/statistics/municipalities.json";
import schools from "@/assets/data/education/schools.json";
import { getTranslations } from "@/lib/i18n";
import { getSource, municipalities } from "@/lib/public-data";
import type { MunicipalityProfile } from "@/features/municipalities/types";

export async function getMunicipalityProfiles(): Promise<MunicipalityProfile[]> {
  const t = await getTranslations();
  return statistics.records.map((record) => ({
    ...record,
    sourceUrl: getSource(record.sourceIds[0]).url,
    schools: schools.records
      .filter((school) => school.municipalityId === record.id)
      .map(({ id, name, level }) => ({ id, name, level }))
      .sort((a, b) => a.name.localeCompare(b.name, "en")),
    officials: (
      municipalities.find((municipality) => municipality.name === record.name)?.officials ?? []
    ).map((official) => ({
      id: official.id,
      name: official.name,
      role: t(
        official.position === "Municipal Mayor"
          ? "home.municipalities.mayor"
          : "home.municipalities.viceMayor",
      ),
      sourceUrl: getSource(
        official.id === "jake-espina" ? "up-ait-kawayan-partnership-2026" : official.sourceIds[0],
      ).url,
    })),
    note: record.id === "kawayan" ? t("home.municipalities.correction") : null,
  }));
}
