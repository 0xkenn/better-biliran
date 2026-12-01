import type { Metadata } from "next";
import { GovernmentPage } from "@/features/government/pages/government-page";
import { getTranslations } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return { title: t("government.title"), description: t("government.description") };
}

export default function Government() {
  return <GovernmentPage />;
}
