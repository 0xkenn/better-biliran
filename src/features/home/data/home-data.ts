import officials from "@/assets/data/government/officials.json";
import municipalOfficials from "@/assets/data/government/municipal-officials.json";
import contacts from "@/assets/data/government/departments/contacts.json";
import budget from "@/assets/data/transparency/budget.json";
import projects from "@/assets/data/transparency/projects.json";
import ordinances from "@/assets/data/legislative/ordinances.json";
import resolutions from "@/assets/data/legislative/resolutions.json";
import sources from "@/assets/data/sources.json";
import type { DirectoryEntry } from "@/features/home/types";

import { getSource, formatDate } from "@/lib/public-data";

const annualBudget = budget.records.find((record) => record.kind === "annual-budget");
if (
  !annualBudget ||
  annualBudget.totalPlannedExpenditure === undefined ||
  !annualBudget.expenditureBreakdown
) {
  throw new Error("Missing annual General Fund budget");
}

export const generalFundBudget = {
  total: annualBudget.totalPlannedExpenditure,
  year: annualBudget.fiscalYear,
  groups: annualBudget.expenditureBreakdown,
  source: getSource(annualBudget.sourceIds[0]),
};

export const collection = {
  checkedAt: formatDate(sources.checkedAt),
  officialCount: officials.records.length + municipalOfficials.records.length,
  contactCount: contacts.records.length,
  projectCount: projects.records.length,
};

export const featuredProjects = [...projects.records]
  .sort((a, b) => b.statusAsOf.localeCompare(a.statusAsOf))
  .slice(0, 2);

export const searchEntries: DirectoryEntry[] = [
  ...officials.records.map((record) => ({
    id: `official-${record.id}`,
    title: record.name,
    detail: record.position,
    href: getSource(record.sourceIds[0]).url,
    keywords: `${record.district ?? ""} government official`,
  })),
  ...municipalOfficials.records.map((record) => ({
    id: `municipal-${record.id}`,
    title: record.name,
    detail: `${record.position} · ${record.municipality}`,
    href: getSource(
      record.id === "jake-espina" ? "up-ait-kawayan-partnership-2026" : record.sourceIds[0],
    ).url,
    keywords: `${record.municipality} government official`,
  })),
  ...contacts.records.map((record) => ({
    id: `contact-${record.id}`,
    title: record.name,
    detail: record.phones.join(" · "),
    href: getSource(record.sourceIds[0]).url,
    keywords: `${record.emails.join(" ")} ${record.category} office contact hotline telephone`,
  })),
  ...budget.records.map((record) => ({
    id: `budget-${record.id}`,
    title: record.title ?? `${record.fiscalYear} ${record.periodLabel} receipts and expenditures`,
    detail: `${record.fiscalYear} · Provincial financial disclosure`,
    href: getSource(record.sourceIds[0]).url,
    keywords: "budget transparency expenditure spending receipts finance",
  })),
  ...projects.records.map((record) => ({
    id: `project-${record.id}`,
    title: record.title,
    detail: `${record.location} · ${record.statusAsOf}`,
    href: getSource(record.sourceIds[0]).url,
    keywords: `${record.description} project infrastructure program transparency`,
  })),
  ...[...ordinances.records, ...resolutions.records].map((record) => ({
    id: `legislation-${record.id}`,
    title: record.title,
    detail: `${record.id.startsWith("ordinance") ? "Ordinance" : "Resolution"} ${record.number}, s. ${record.seriesYear}`,
    href: getSource("sp-archive").url,
    keywords: "legislative ordinance resolution",
  })),
];
