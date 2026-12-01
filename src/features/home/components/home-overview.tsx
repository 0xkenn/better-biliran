import { Icon } from "@/components/ui/icon";
import type { OverviewCard } from "@/features/home/types";
import Link from "next/link";
import { provinceOverview } from "@/lib/province-statistics";
import { getTranslations } from "@/lib/i18n";

export async function HomeOverview() {
  const t = await getTranslations();
  const cards: OverviewCard[] = [
    {
      id: "government",
      icon: "building",
      title: t("home.overview.government"),
      description: t("home.overview.governmentDescription"),
    },
    {
      id: "municipalities",
      icon: "pin",
      title: t("home.overview.municipalities"),
      description: t("home.overview.municipalitiesDescription"),
    },
    {
      id: "transparency",
      icon: "document",
      title: t("home.overview.transparency"),
      description: t("home.overview.transparencyDescription"),
    },
    {
      id: "contact",
      icon: "phone",
      title: t("home.overview.contacts"),
      description: t("home.overview.contactsDescription"),
    },
  ];

  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="page-container py-14 sm:py-18"
    >
      <p className="eyebrow">{t("home.overview.eyebrow")}</p>
      <h2 id="explore-heading" className="section-heading mt-3">
        {t("home.overview.heading")}
      </h2>
      <p className="mt-3 text-sm leading-6 text-slate-500">{t("home.overview.description")}</p>
      <div className="card-grid mt-8 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <a key={card.id} href={`#${card.id}`} className="card-surface group flex flex-col p-6">
            <span className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-lg bg-blue-50 text-brand-blue">
                <Icon name={card.icon} />
              </span>
              <Icon
                name="arrow"
                className="size-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-blue"
              />
            </span>
            <h3 className="card-title mt-5 text-slate-900">{card.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">{card.description}</p>
          </a>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-4 rounded-lg border border-yellow-200 bg-[#fffcef] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-3xl text-sm leading-6 text-slate-600">
          <strong className="font-semibold text-brand-blue">
            {t("home.overview.servicesTitle")}
          </strong>{" "}
          {t("home.overview.servicesDescription")}
        </p>
        <a
          href="#contact"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
        >
          {t("home.overview.servicesLink")}
          <Icon name="arrow" className="size-4" />
        </a>
      </div>
      <div className="mt-12 border-t border-slate-200 pt-7">
        <p className="text-[10px] font-semibold tracking-[0.17em] text-slate-500">
          {t("home.overview.glance")}
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-4 lg:gap-8">
          {[
            {
              value: provinceOverview.population.toLocaleString("en-PH"),
              label: t("home.overview.population"),
            },
            {
              value: String(provinceOverview.municipalities),
              label: t("home.overview.municipalityCount"),
            },
            { value: provinceOverview.barangays, label: t("home.overview.barangays") },
            {
              value: provinceOverview.households.toLocaleString("en-PH"),
              label: t("home.overview.households"),
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-2 border-l-2 border-brand-yellow pl-4"
            >
              <dt className="order-2 text-xs leading-5 text-slate-500">{stat.label}</dt>
              <dd className="text-3xl font-bold tracking-tight sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <Link
          href="/statistics"
          className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
        >
          {t("home.overview.viewStatistics")}
        </Link>
      </div>
    </section>
  );
}
