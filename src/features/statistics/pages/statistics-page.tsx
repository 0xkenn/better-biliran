import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Card, CardBody, CardFooter } from "@/components/ui/card";
import { StatisticBars } from "@/features/statistics/components/statistic-bars";
import { PopulationChart } from "@/features/statistics/components/population-chart";
import { MunicipalityComparison } from "@/features/statistics/components/municipality-comparison";
import municipalities from "@/assets/data/statistics/municipalities.json";
import schools from "@/assets/data/education/schools.json";
import budget from "@/assets/data/transparency/budget.json";
import { getProvinceStatistic, provinceOverview } from "@/lib/province-statistics";
import { getSource, formatPesos } from "@/lib/public-data";
import { getTranslations } from "@/lib/i18n";

export async function StatisticsPage() {
  const t = await getTranslations();
  const number = new Intl.NumberFormat("en-PH");
  const quickstat = getSource("psa-biliran-quickstat-feb-2026");
  const households = getSource("psa-households-2024");
  const annualBudget = budget.records.find((record) => record.id === "general-fund-budget-2026");
  if (!annualBudget?.expenditureBreakdown || !annualBudget.totalPlannedExpenditure)
    throw new Error("Missing annual budget");
  const population = getProvinceStatistic("population");
  const economy = getProvinceStatistic("economic-output");
  const householdSize =
    getProvinceStatistic("household-population").values[0].value / provinceOverview.households;
  const sourceLink = (url: string, label: string) => (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-9 items-center text-sm font-medium underline underline-offset-4"
    >
      {label}
    </a>
  );
  const comparisonRows = municipalities.records.map((item) => ({
    id: item.id,
    name: item.name,
    population: item.population,
    barangays: item.barangayCount,
    schools: schools.records.filter((school) => school.municipalityId === item.id).length,
  }));

  return (
    <div id="top" className="min-h-svh bg-slate-50 text-brand-blue">
      <SiteHeader activePage="statistics" />
      <main id="main-content" tabIndex={-1}>
        <section className="border-b-4 border-brand-yellow bg-brand-blue py-14 text-white sm:py-18">
          <div className="page-container">
            <p className="text-sm font-semibold tracking-widest text-brand-yellow uppercase">
              {t("statistics.badge")}
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              {t("statistics.heading")}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
              {t("statistics.description")}
            </p>
          </div>
        </section>
        <div className="page-container py-10 sm:py-14">
          <dl className="grid grid-cols-2 gap-6 border-b border-slate-200 pb-10 lg:grid-cols-4">
            {(["population", "municipalities", "barangays", "households"] as const).map((key) => (
              <div key={key} className="border-l-2 border-brand-yellow pl-4">
                <dt className="text-sm text-slate-600">{t(`statistics.${key}`)}</dt>
                <dd className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  {number.format(provinceOverview[key])}
                </dd>
                <dd className="mt-2 text-xs text-slate-500">
                  {t(
                    key === "barangays" || key === "municipalities"
                      ? "statistics.administrativeDate"
                      : "statistics.censusDate",
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <nav
            aria-label={t("statistics.sections")}
            className="flex flex-wrap gap-x-6 gap-y-2 py-6 text-sm font-semibold"
          >
            {(["people", "comparison", "economy", "agriculture", "budget"] as const).map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="inline-flex min-h-10 items-center hover:underline"
              >
                {t(`statistics.${id}Heading`)}
              </a>
            ))}
          </nav>
          <section id="people" aria-labelledby="people-heading" className="py-6">
            <h2 id="people-heading" className="section-heading">
              {t("statistics.peopleHeading")}
            </h2>
            <div className="card-grid mt-6 lg:grid-cols-2">
              <Card>
                <CardBody>
                  <h3 className="text-xl font-semibold">{t("statistics.populationTrend")}</h3>
                  <p className="mt-2 mb-6 text-sm leading-6 text-slate-500">
                    {t("statistics.populationNote")}
                  </p>
                  <PopulationChart
                    values={population.values}
                    label={t("statistics.populationTrend")}
                  />
                </CardBody>
                <CardFooter>
                  {sourceLink(quickstat.url, t("statistics.quickstatSource"))}
                </CardFooter>
              </Card>
              <Card>
                <CardBody>
                  <h3 className="text-xl font-semibold">{t("statistics.householdHeading")}</h3>
                  <p className="mt-2 text-sm text-slate-500">{t("statistics.censusDate")}</p>
                  <dl className="mt-6 space-y-6">
                    <div>
                      <dt className="text-sm text-slate-600">{t("statistics.households")}</dt>
                      <dd className="mt-2 text-4xl font-bold">
                        {number.format(provinceOverview.households)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-slate-600">{t("statistics.householdSize")}</dt>
                      <dd className="mt-2 text-4xl font-bold">{householdSize.toFixed(1)}</dd>
                    </div>
                  </dl>
                  <p className="mt-6 text-sm leading-6 text-slate-500">
                    {t("statistics.householdNote")}
                  </p>
                </CardBody>
                <CardFooter>
                  {sourceLink(households.url, t("statistics.householdSource"))}
                </CardFooter>
              </Card>
            </div>
          </section>
          <section id="comparison" aria-labelledby="comparison-heading" className="py-8">
            <h2 id="comparison-heading" className="section-heading">
              {t("statistics.comparisonHeading")}
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-500">
              {t("statistics.comparisonDescription")}
            </p>
            <Card className="mt-6">
              <CardBody className="sm:p-8">
                <MunicipalityComparison
                  rows={comparisonRows}
                  labels={{
                    metric: t("statistics.metric"),
                    population: t("statistics.population"),
                    barangays: t("statistics.barangays"),
                    schools: t("statistics.schools"),
                    populationNote: t("statistics.censusDate"),
                    barangaysNote: t("statistics.administrativeDate"),
                    schoolsNote: t("statistics.schoolsNote"),
                  }}
                />
              </CardBody>
              <CardFooter className="flex flex-wrap gap-x-6 gap-y-2">
                {sourceLink(quickstat.url, t("statistics.quickstatSource"))}
                {sourceLink(
                  "https://psa.gov.ph/classification/psgc/citimuni/0807800000",
                  t("statistics.psgcSource"),
                )}
                {sourceLink(getSource("deped-nid-biliran").url, t("statistics.schoolSource"))}
                <Link
                  href="/municipalities#municipalities"
                  className="inline-flex min-h-9 items-center text-sm font-medium underline underline-offset-4"
                >
                  {t("statistics.exploreMap")}
                </Link>
              </CardFooter>
            </Card>
          </section>
          <section id="economy" aria-labelledby="economy-heading" className="py-8">
            <h2 id="economy-heading" className="section-heading">
              {t("statistics.economyHeading")}
            </h2>
            <div className="card-grid mt-6 lg:grid-cols-2">
              <Card>
                <CardBody>
                  <h3 className="text-xl font-semibold">{t("statistics.outputHeading")}</h3>
                  <p className="mt-2 mb-6 text-sm leading-6 text-slate-500">
                    {t("statistics.outputNote")}
                  </p>
                  <StatisticBars
                    rows={economy.values.map((item) => ({
                      label: String(item.year),
                      value: item.value,
                      displayValue: formatPesos(item.value),
                    }))}
                  />
                </CardBody>
                <CardFooter>
                  {sourceLink(quickstat.url, t("statistics.quickstatSource"))}
                </CardFooter>
              </Card>
              <Card>
                <CardBody>
                  <h3 className="text-xl font-semibold">{t("statistics.livingHeading")}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {t("statistics.livingNote")}
                  </p>
                  <dl className="mt-6 divide-y divide-slate-100">
                    {(["family-income", "family-expenditure", "poverty-population"] as const).map(
                      (id) => (
                        <div key={id} className="py-4 first:pt-0">
                          <dt className="text-sm text-slate-600">{t(`statistics.${id}`)}</dt>
                          <dd className="mt-2 text-2xl font-bold">
                            {id === "poverty-population"
                              ? `${getProvinceStatistic(id).values[0].value}%`
                              : formatPesos(getProvinceStatistic(id).values[0].value)}
                          </dd>
                        </div>
                      ),
                    )}
                  </dl>
                </CardBody>
                <CardFooter>
                  {sourceLink(quickstat.url, t("statistics.quickstatSource"))}
                </CardFooter>
              </Card>
            </div>
          </section>
          <div className="card-grid py-8 lg:grid-cols-2">
            <section id="agriculture" aria-labelledby="agriculture-heading">
              <Card>
                <CardBody>
                  <h2 id="agriculture-heading" className="text-xl font-semibold">
                    {t("statistics.agricultureHeading")}
                  </h2>
                  <p className="mt-2 mb-6 text-sm leading-6 text-slate-500">
                    {t("statistics.livestockNote")}
                  </p>
                  <StatisticBars
                    rows={(["carabao", "cattle", "goats", "swine", "chickens"] as const).map(
                      (label) => {
                        const item = getProvinceStatistic("livestock").values.find(
                          (value) => "label" in value && value.label === label,
                        );
                        if (!item) throw new Error(`Missing livestock count: ${label}`);
                        return {
                          label: t(`statistics.${label}`),
                          value: item.value,
                          displayValue: number.format(item.value),
                        };
                      },
                    )}
                  />
                </CardBody>
                <CardFooter>
                  {sourceLink(quickstat.url, t("statistics.quickstatSource"))}
                </CardFooter>
              </Card>
            </section>
            <section id="budget" aria-labelledby="budget-heading">
              <Card>
                <CardBody>
                  <h2 id="budget-heading" className="text-xl font-semibold">
                    {t("statistics.budgetHeading")}
                  </h2>
                  <p className="mt-3 text-3xl font-bold tracking-tight">
                    {formatPesos(annualBudget.totalPlannedExpenditure)}
                  </p>
                  <p className="mt-2 mb-6 text-sm leading-6 text-slate-500">
                    {t("statistics.budgetNote")}
                  </p>
                  <StatisticBars
                    rows={annualBudget.expenditureBreakdown.map((item, index) => ({
                      label: t(
                        (
                          [
                            "statistics.budgetGroup0",
                            "statistics.budgetGroup1",
                            "statistics.budgetGroup2",
                            "statistics.budgetGroup3",
                          ] as const
                        )[index],
                      ),
                      value: item.amount,
                      displayValue: formatPesos(item.amount),
                    }))}
                  />
                </CardBody>
                <CardFooter>
                  {sourceLink(
                    getSource(annualBudget.sourceIds[0]).url,
                    t("statistics.budgetSource"),
                  )}
                </CardFooter>
              </Card>
            </section>
          </div>
          <p className="border-t border-slate-200 pt-6 text-sm leading-7 text-slate-500">
            {t("statistics.coverage")}
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
