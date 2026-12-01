import type { ReactNode } from "react";
import type contacts from "@/assets/data/government/departments/contacts.json";

export type OfficialCardProps = {
  name: string;
  position: string;
  contact: Pick<(typeof contacts.records)[number], "phones" | "emails" | "address"> | null;
  compact?: boolean;
  children?: ReactNode;
};
