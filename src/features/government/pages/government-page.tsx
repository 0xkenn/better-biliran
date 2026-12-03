import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Icon } from "@/components/ui/icon";
import { ProvincialLeadership } from "@/features/government/components/provincial-leadership";
import { ProvincialBoard } from "@/features/government/components/provincial-board";
import { GovernmentDepartments } from "@/features/government/components/government-departments";
import { MunicipalOfficials } from "@/features/government/components/municipal-officials";
import officials from "@/assets/data/government/officials.json";
import { leaders } from "@/lib/public-data";
import { boardMembers, departments } from "@/features/government/data/government-data";
import { DirectorySources } from "@/features/government/components/directory-sources";
import { getTranslations } from "@/lib/i18n";

export async function GovernmentPage() {
  const t = await getTranslations();
  return (
    <div id="top" className="min-h-svh bg-white text-brand-blue">
      <SiteHeader activePage="government" />
      <main id="main-content" tabIndex={-1}>
        <section className="border-b-4 border-brand-yellow bg-brand-blue py-14 text-center text-white sm:py-18">
          <div className="page-container">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium">
              <Icon name="building" className="size-4 text-brand-yellow" />
              {t("government.badge")}
            </span>
            <h1 className="mx-auto mt-5 max-w-3xl text-3xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
              {t("government.heading")}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
              {t("government.subtitle")}
            </p>
          </div>
        </section>
        <nav aria-label={t("government.jumpLabel")} className="border-b border-slate-200 bg-white">
          <div className="page-container flex flex-wrap items-center justify-center gap-x-6 gap-y-1 py-3 text-xs font-semibold sm:gap-x-10">
            {[
              { id: "leadership", label: t("government.leadership") },
              { id: "provincial-board", label: t("government.board") },
              { id: "departments", label: t("government.departments") },
              { id: "municipalities", label: t("government.municipalities") },
              { id: "directory-sources", label: t("government.directory.sourcesTitle") },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="inline-flex min-h-10 items-center border-b-2 border-transparent hover:border-brand-yellow"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
        <ProvincialLeadership />
        <ProvincialBoard />
        <GovernmentDepartments />
        <MunicipalOfficials />
        <div className="page-container pb-10">
          <DirectorySources
            checkedAt={officials.checkedAt}
            officials={[
              ...leaders,
              ...boardMembers,
              ...departments.flatMap((department) => (department.head ? [department.head] : [])),
              ...departments,
              ...leaders.flatMap((leader) => (leader.contact ? [leader.contact] : [])),
            ]}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
