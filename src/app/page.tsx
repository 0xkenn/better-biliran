import type { Metadata } from "next";
import { HomePage } from "@/features/home/pages/home-page";
import { getTranslations } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return {
    title: t("home.title"),
    description: t("home.description"),
    openGraph: {
      title: t("home.title"),
      description: t("home.description"),
      type: "website",
      locale: "en_PH",
      siteName: "Better Biliran",
    },
  };
}

export default function Home() {
  return <HomePage />;
}
