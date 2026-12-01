import type { Metadata } from "next";
import { MunicipalitiesPage } from "@/features/municipalities/pages/municipalities-page";
import { getTranslations } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return { title: t("municipalities.title"), description: t("municipalities.description") };
}

export default function Municipalities() {
  return <MunicipalitiesPage />;
}
