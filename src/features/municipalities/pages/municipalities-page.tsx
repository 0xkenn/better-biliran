import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MunicipalitiesSection } from "@/features/municipalities/components/municipalities-section";
import { BiliranWeatherSection } from "@/features/municipalities/components/biliran-weather-section";
import { getTranslations } from "@/lib/i18n";

export async function MunicipalitiesPage() {
  const t = await getTranslations();
  return (
    <div id="top" className="min-h-svh bg-slate-50 text-brand-blue">
      <SiteHeader activePage="municipalities" />
      <main id="main-content" tabIndex={-1}>
        <section className="border-b-4 border-brand-yellow bg-brand-blue py-10 text-center text-white sm:py-12">
          <div className="page-container">
            <p className="text-sm font-semibold tracking-widest text-brand-yellow uppercase">
              {t("municipalities.badge")}
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {t("municipalities.heading")}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100">
              {t("municipalities.description")}
            </p>
          </div>
        </section>
        <MunicipalitiesSection layout="centered" />
        <BiliranWeatherSection />
        <div className="page-container flex flex-wrap justify-center gap-x-8 gap-y-2 pb-10 text-sm font-semibold">
          <Link
            href="/statistics"
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            {t("municipalities.provinceStatistics")}
          </Link>
          <Link
            href="/government"
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            {t("municipalities.provinceGovernment")}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
