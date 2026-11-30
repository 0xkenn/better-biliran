import type { Metadata } from "next";
import { ComingSoonPage } from "@/features/coming-soon/pages/coming-soon-page";
import { getTranslations } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return {
    title: t("comingSoon.title"),
    description: t("comingSoon.description"),
  };
}

export default function Home() {
  return <ComingSoonPage />;
}
