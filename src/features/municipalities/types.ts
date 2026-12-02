import type translation from "@/assets/locales/en/translation.js";

export type BiliranWeatherLabels = typeof translation.municipalities.weather;
export type BiliranWeatherProps = { labels: BiliranWeatherLabels };
export type BiliranForecast = {
  time: string;
  temperature: number | null;
  feelsLike: number | null;
  humidity: number | null;
  wind: number | null;
  code: number | null;
  days: {
    date: string;
    high: number | null;
    low: number | null;
    rain: number | null;
    code: number | null;
  }[];
};

export type MunicipalityMapRegion = {
  id: string;
  name: string;
  path: string;
  color: string;
  labelX: number;
  labelY: number;
};
export type MunicipalityProfile = {
  id: string;
  name: string;
  psgcCode: string;
  population: number;
  populationYear: number;
  barangayCount: number;
  barangaysAsOf: string;
  schools: { id: string; name: string; level: string }[];
  sourceUrl: string;
  officials: { id: string; name: string; role: string; sourceUrl: string }[];
  note: string | null;
};
export type MunicipalityExplorerProps = {
  layout?: "split" | "centered";
  municipalities: MunicipalityProfile[];
  educationUrl: string;
  schoolLevelSourceUrl: string;
  labels: {
    map: string;
    mapDescription: string;
    mapNote: string;
    list: string;
    select: string;
    selected: string;
    overview: string;
    province: string;
    profile: string;
    population: string;
    census: string;
    barangays: string;
    barangayDate: string;
    schools: string;
    schoolList: string;
    schoolId: string;
    schoolsChecked: string;
    schoolsNote: string;
    education: string;
    officials: string;
    source: string;
    statisticsSource: string;
    overviewNote: string;
    announcement: string;
    elementary: string;
    secondary: string;
    integrated: string;
    schoolLevelsNote: string;
    schoolLevelSource: string;
    noSchools: string;
  };
};
export type MunicipalitiesSectionProps = { layout?: "split" | "centered" };
export type MunicipalitySchoolDirectoryProps = {
  schools: MunicipalityProfile["schools"];
  labels: Pick<
    MunicipalityExplorerProps["labels"],
    "elementary" | "secondary" | "integrated" | "schoolId" | "noSchools"
  >;
};
