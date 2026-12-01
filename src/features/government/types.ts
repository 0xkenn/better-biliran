import type officials from "@/assets/data/government/officials.json";
import type { IconName } from "@/components/ui/types";

export type Official = (typeof officials.records)[number];

export type OfficialSourceProps = {
  official: Pick<Official, "sourceIds" | "evidencePeriod" | "notes">;
};

export type GovernmentSectionHeadingProps = {
  id: string;
  icon: IconName;
  badge: string;
  title: string;
  description: string;
};
