import { Icon } from "@/components/ui/icon";
import { DirectorySearch } from "@/features/home/components/directory-search";
import { searchEntries } from "@/features/home/data/home-data";
import { getTranslations } from "@/lib/i18n";

export async function HomeHero() {
  const t = await getTranslations();

  return (
    <section
      aria-labelledby="welcome-heading"
      className="home-hero relative overflow-hidden bg-brand-blue text-white"
    >
      <div className="page-container relative z-10 grid items-center gap-10 py-14 sm:py-18 lg:grid-cols-[1.12fr_1fr] lg:gap-20 lg:py-20">
        <div>
          <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.17em] text-blue-100">
            <span className="h-0.5 w-7 bg-brand-yellow" />
            {t("home.hero.eyebrow")}
          </p>
          <h1
            id="welcome-heading"
            className="mt-5 text-[2.6rem] leading-[1.12] font-bold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[3.8rem]"
          >
            {t("home.hero.heading")}
            <span className="mt-1 block text-brand-yellow">{t("home.hero.emphasis")}</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
            {t("home.hero.description")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#explore"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-brand-yellow px-5 text-sm font-bold text-brand-blue transition-colors hover:bg-yellow-300"
            >
              {t("home.hero.explore")}
              <Icon name="arrow" className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-blue-300/45 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Icon name="phone" className="size-4" />
              {t("home.hero.contact")}
            </a>
          </div>
          <p className="mt-8 max-w-sm text-xs leading-6 text-blue-200">{t("home.hero.note")}</p>
        </div>
        <DirectorySearch
          entries={searchEntries}
          labels={{
            title: t("home.search.title"),
            description: t("home.search.description"),
            placeholder: t("home.search.placeholder"),
            clear: t("home.search.clear"),
            results: t("home.search.results"),
            noResults: t("home.search.noResults"),
            noResultsHint: t("home.search.noResultsHint"),
            popular: t("home.search.popular"),
            source: t("home.search.source"),
          }}
          shortcuts={[
            { label: t("home.search.officials"), href: "#government" },
            { label: t("home.search.budget"), href: "#transparency" },
            { label: t("home.search.contacts"), href: "#contact" },
          ]}
        />
      </div>
      <div aria-hidden="true" className="h-1 bg-brand-yellow" />
    </section>
  );
}
