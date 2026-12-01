import type { IconName } from "@/components/ui/types";

export type DirectoryEntry = {
  id: string;
  title: string;
  detail: string;
  href: string;
  keywords: string;
};

export type DirectorySearchProps = {
  entries: DirectoryEntry[];
  labels: {
    title: string;
    description: string;
    placeholder: string;
    clear: string;
    results: string;
    noResults: string;
    noResultsHint: string;
    popular: string;
    source: string;
  };
  shortcuts: { label: string; href: string }[];
};

export type OverviewCard = {
  id: string;
  icon: IconName;
  title: string;
  description: string;
};
