import officials from "@/assets/data/government/municipal-officials.json";
import type { MunicipalDirectory } from "@/features/government/types";

export const municipalDirectories: MunicipalDirectory[] = [
  ...new Set(officials.records.map((record) => record.municipality)),
]
  .sort()
  .map((name) => {
    const records = officials.records.filter((record) => record.municipality === name);
    return {
      name,
      slug: name.toLowerCase(),
      leadership: records
        .filter((record) => record.category === "leadership")
        .sort(
          (a, b) =>
            Number(a.position !== "Municipal Mayor") - Number(b.position !== "Municipal Mayor"),
        ),
      council: records
        .filter((record) => record.category === "council")
        .sort((a, b) => a.name.localeCompare(b.name, "en")),
      administration: records
        .filter((record) => record.category === "administration")
        .sort((a, b) => a.position.localeCompare(b.position, "en")),
    };
  });

export function getMunicipalDirectory(slug: string) {
  return municipalDirectories.find((municipality) => municipality.slug === slug);
}
