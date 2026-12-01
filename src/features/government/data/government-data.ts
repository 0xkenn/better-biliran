import officials from "@/assets/data/government/officials.json";
import contacts from "@/assets/data/government/departments/contacts.json";
import type { IconName } from "@/components/ui/types";
import type { Official } from "@/features/government/types";

export const boardMembers: Official[] = officials.records.filter(
  (official) =>
    official.position.startsWith("Board Member") || official.selectionType === "ex-officio",
);

const departmentIcons: Record<string, IconName> = {
  "sp-office": "users",
  "accounting-office": "calculator",
  "budget-office": "budget",
  "planning-office": "planning",
  "treasurer-office": "cash",
  "provincial-hospital": "health",
  "provincial-health-office": "health",
  pdrrmo: "shield",
};

export const departments = contacts.records
  .filter((contact) => Object.hasOwn(departmentIcons, contact.id))
  .map((contact) => ({
    ...contact,
    icon: departmentIcons[contact.id],
    head: officials.records.find(
      (official) => official.selectionType === "appointed" && official.contactId === contact.id,
    ),
  }));
