import province from "@/assets/data/statistics/province.json";
import municipalities from "@/assets/data/statistics/municipalities.json";

export function getProvinceStatistic(id: string) {
  const record = province.records.find((item) => item.id === id);
  if (!record) throw new Error(`Missing province statistic: ${id}`);
  return record;
}

export const provinceOverview = {
  population: municipalities.records.reduce((sum, item) => sum + item.population, 0),
  municipalities: municipalities.records.length,
  barangays: municipalities.records.reduce((sum, item) => sum + item.barangayCount, 0),
  households: getProvinceStatistic("households").values[0].value,
};
