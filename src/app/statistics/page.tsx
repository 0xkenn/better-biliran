import type { Metadata } from "next";
import { StatisticsPage } from "@/features/statistics/pages/statistics-page";
import { getTranslations } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return { title: t("statistics.title"), description: t("statistics.description") };
}

export default function Statistics() {
  return <StatisticsPage />;
}
