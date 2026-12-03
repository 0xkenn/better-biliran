import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Icon } from "@/components/ui/icon";
import { MunicipalDirectorySection } from "@/features/government/components/municipal-directory-section";
import { DirectorySources } from "@/features/government/components/directory-sources";
import { municipalDirectories } from "@/features/government/data/municipal-directory-data";
import type { MunicipalDirectoryPageProps } from "@/features/government/types";
import officials from "@/assets/data/government/municipal-officials.json";
import { getTranslations } from "@/lib/i18n";

export async function MunicipalDirectoryPage({ municipality }: MunicipalDirectoryPageProps) {
  const t = await getTranslations();
  const sections = [
    {
      id: "leadership",
      title: t("government.directory.leadership"),
      description: t("government.directory.leadershipDescription"),
      officials: municipality.leadership,
      leadership: true,
    },
    {
      id: "council",
      title: t("government.directory.council"),
      description: t("government.directory.councilDescription"),
      officials: municipality.council,
    },
    {
      id: "administration",
      title: t("government.directory.administration"),
      description: t("government.directory.administrationDescription"),
      officials: municipality.administration,
    },
  ];
  return (
    <div id="top" className="min-h-svh bg-white text-brand-blue">
      <SiteHeader activePage="government" />
      <main id="main-content" tabIndex={-1}>
        <section className="border-b-4 border-brand-yellow bg-brand-blue py-10 text-white sm:py-14">
          <div className="page-container">
            <nav aria-label={t("government.directory.breadcrumb")}>
              <ol className="flex flex-wrap items-center gap-2 text-sm text-blue-100">
                <li>
                  <Link
                    href="/government"
                    className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white"
                  >
                    {t("navigation.government")}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{municipality.name}</li>
              </ol>
            </nav>
            <p className="mt-6 text-xs font-semibold tracking-widest text-brand-yellow">
              {t("government.municipalitiesBadge")}
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              {t("government.directory.heading", { municipality: municipality.name })}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
              {t("government.directory.subtitle", { municipality: municipality.name })}
            </p>
          </div>
        </section>
        <nav aria-label={t("government.directory.jumpLabel")} className="border-b border-slate-200">
          <div className="page-container flex flex-wrap gap-x-8 py-2">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="inline-flex min-h-11 items-center gap-2 py-2 text-sm font-semibold hover:underline"
              >
                {section.title}
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs">
                  {section.officials.length}
                </span>
              </a>
            ))}
            <a
              href="#directory-sources"
              className="inline-flex min-h-11 items-center py-2 text-sm text-slate-600 hover:underline"
            >
              {t("government.directory.sourcesTitle")}
            </a>
          </div>
        </nav>
        <div className="page-container">
          <div className="divide-y divide-slate-200">
            {sections.map((section) => (
              <MunicipalDirectorySection key={section.id} {...section} />
            ))}
          </div>
          <DirectorySources
            municipal
            officials={sections.flatMap((section) => section.officials)}
            checkedAt={officials.checkedAt}
          />
          <nav
            aria-label={t("government.directory.otherMunicipalities")}
            className="border-t border-slate-200 py-8"
          >
            <p className="mb-4 text-sm font-semibold">
              {t("government.directory.otherMunicipalities")}
            </p>
            <div className="flex flex-wrap gap-2">
              {municipalDirectories.map((item) => (
                <Link
                  key={item.slug}
                  href={`/government/${item.slug}`}
                  aria-current={item.slug === municipality.slug ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-lg border px-4 py-2 text-sm font-medium ${item.slug === municipality.slug ? "border-brand-blue bg-brand-blue text-white" : "border-slate-200 hover:border-brand-blue hover:bg-blue-50"}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <Link
              href="/government#municipalities"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4"
            >
              <Icon name="arrow" className="size-4 rotate-180" />
              {t("government.directory.back")}
            </Link>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
