import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MunicipalDirectoryPage } from "@/features/government/pages/municipal-directory-page";
import {
  getMunicipalDirectory,
  municipalDirectories,
} from "@/features/government/data/municipal-directory-data";
import { getTranslations } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return municipalDirectories.map(({ slug }) => ({ municipality: slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/government/[municipality]">): Promise<Metadata> {
  const { municipality: slug } = await params;
  const municipality = getMunicipalDirectory(slug);
  if (!municipality) notFound();
  const t = await getTranslations();
  return {
    title: t("government.directory.title", { municipality: municipality.name }),
    description: t("government.directory.description", { municipality: municipality.name }),
  };
}

export default async function MunicipalGovernment({
  params,
}: PageProps<"/government/[municipality]">) {
  const { municipality: slug } = await params;
  const municipality = getMunicipalDirectory(slug);
  if (!municipality) notFound();
  return <MunicipalDirectoryPage municipality={municipality} />;
}
