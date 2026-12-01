import { Icon } from "@/components/ui/icon";
import { featuredProjects, generalFundBudget } from "@/features/home/data/home-data";
import { formatDate, formatPesos, getSource } from "@/lib/public-data";
import { getTranslations } from "@/lib/i18n";

export async function TransparencySection() {
  const t = await getTranslations();
  const links = [
    {
      id: "full-disclosure",
      title: t("home.transparency.financial"),
      description: t("home.transparency.financialDescription"),
    },
    {
      id: "sp-archive",
      title: t("home.transparency.legislative"),
      description: t("home.transparency.legislativeDescription"),
    },
  ];

  return (
    <section
      id="transparency"
      aria-labelledby="transparency-heading"
      className="page-container py-14 sm:py-18"
    >
      <p className="eyebrow">{t("home.transparency.eyebrow")}</p>
      <h2 id="transparency-heading" className="section-heading mt-3">
        {t("home.transparency.heading")}
      </h2>
      <p className="mt-3 text-sm leading-6 text-slate-500">{t("home.transparency.description")}</p>
      <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div className="card-surface p-6" data-tone="brand">
          <p className="text-[10px] font-semibold tracking-[0.13em] text-blue-100">
            {t("home.transparency.budget")}
          </p>
          <p className="mt-4 text-4xl font-semibold tracking-tight text-brand-yellow sm:text-5xl">
            ₱{(generalFundBudget.total / 1_000_000_000).toFixed(2)}
            <span className="ml-1 text-2xl sm:text-3xl">B</span>
          </p>
          <p className="mt-2 text-sm text-blue-100">{formatPesos(generalFundBudget.total)}</p>
          <p className="mt-2 text-xs leading-6 text-blue-200">
            {t("home.transparency.budgetNote")}
          </p>
          <dl className="mt-7 space-y-5 border-t border-white/20 pt-6">
            {generalFundBudget.groups.map((group) => (
              <div key={group.label}>
                <div className="flex justify-between gap-4 text-xs leading-5">
                  <dt className="max-w-64 text-blue-100">{group.label}</dt>
                  <dd className="shrink-0 font-medium">
                    {((group.amount / generalFundBudget.total) * 100).toFixed(1)}%
                  </dd>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-2 h-1 overflow-hidden rounded-full bg-white/15"
                >
                  <div
                    className="h-full rounded-full bg-brand-yellow"
                    style={{ width: `${(group.amount / generalFundBudget.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </dl>
          <a
            href={generalFundBudget.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white hover:underline"
          >
            {t("home.transparency.budgetSource")}
            <Icon name="external" className="size-3.5" />
          </a>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{t("home.transparency.records")}</h3>
          <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
            {links.map((link) => (
              <a
                key={link.id}
                href={getSource(link.id).url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                  <Icon name="document" className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-semibold group-hover:underline">
                    {link.title}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">
                    {link.description}
                  </span>
                </span>
                <Icon name="external" className="size-4 text-slate-400" />
              </a>
            ))}
          </div>
          <h3 className="mt-8 text-sm font-semibold">{t("home.transparency.reports")}</h3>
          <div className="mt-4 space-y-5">
            {featuredProjects.map((project) => (
              <article key={project.id} className="border-l-2 border-brand-yellow pl-4">
                <p className="text-[11px] text-slate-500">
                  {t("home.transparency.reportDate", { date: formatDate(project.statusAsOf) })}
                </p>
                <a
                  href={getSource(project.sourceIds[0]).url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-start gap-2 text-sm leading-6 font-semibold hover:underline"
                >
                  {project.title}
                  <Icon name="external" className="mt-1.5 size-3" />
                </a>
                <p className="mt-1 text-xs leading-5 text-slate-500">{project.location}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-6 text-slate-500">
            {t("home.transparency.reportNote")}
          </p>
        </div>
      </div>
    </section>
  );
}
