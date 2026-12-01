export type StatisticBar = { label: string; value: number; displayValue: string };
export type StatisticBarsProps = { rows: StatisticBar[] };
export type PopulationChartProps = {
  values: { year: number; value: number }[];
  label: string;
};
export type MunicipalityComparisonProps = {
  rows: { id: string; name: string; population: number; barangays: number; schools: number }[];
  labels: {
    metric: string;
    population: string;
    barangays: string;
    schools: string;
    populationNote: string;
    barangaysNote: string;
    schoolsNote: string;
  };
};
