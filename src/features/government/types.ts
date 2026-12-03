import type officials from "@/assets/data/government/officials.json";
import type municipalOfficials from "@/assets/data/government/municipal-officials.json";
import type { IconName } from "@/components/ui/types";

export type Official = (typeof officials.records)[number];

export type MunicipalOfficial = (typeof municipalOfficials.records)[number];

export type MunicipalDirectory = {
  name: string;
  slug: string;
  leadership: MunicipalOfficial[];
  council: MunicipalOfficial[];
  administration: MunicipalOfficial[];
};

export type MunicipalDirectoryPageProps = {
  municipality: MunicipalDirectory;
};

export type MunicipalDirectorySectionProps = {
  id: string;
  title: string;
  description: string;
  officials: MunicipalOfficial[];
  leadership?: boolean;
};

export type DirectorySourcesProps = {
  officials: Array<Pick<Official, "name" | "sourceIds" | "notes"> & { evidencePeriod?: string }>;
  checkedAt: string;
  municipal?: boolean;
};

export type GovernmentSectionHeadingProps = {
  id: string;
  icon: IconName;
  badge: string;
  title: string;
  description: string;
};
