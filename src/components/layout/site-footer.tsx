import Link from "next/link";
import { BrandLogo } from "@/components/branding/brand-logo";
import { Icon } from "@/components/ui/icon";
import { getTranslations } from "@/lib/i18n";

export async function SiteFooter() {
  const t = await getTranslations();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="page-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label={t("navigation.brandHome")} className="inline-block w-40">
            <BrandLogo sizes="160px" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600">
            {t("footer.description")}
          </p>
          <p className="mt-3 max-w-sm text-xs leading-6 text-slate-500">
            {t("footer.independent")}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">{t("footer.explore")}</h2>
          <ul className="mt-4 space-y-1 text-sm text-slate-500">
            {[
              { href: "/government", label: t("navigation.government") },
              { href: "/statistics", label: t("navigation.statistics") },
              { href: "/municipalities", label: t("navigation.municipalities") },
              { href: "/#transparency", label: t("navigation.transparency") },
              { href: "/#contact", label: t("navigation.contact") },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-9 items-center hover:text-brand-blue hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold">{t("footer.resources")}</h2>
          <ul className="mt-4 space-y-1 text-sm text-slate-500">
            {[
              { href: "https://biliran.gov.ph/", label: t("footer.province") },
              { href: "https://biliran.gov.ph/full-disclosure/", label: t("footer.disclosures") },
              { href: "https://bp-sangguniangpanlalawigan.com/", label: t("footer.legislature") },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-2 hover:text-brand-blue hover:underline"
                >
                  {link.label}
                  <Icon name="external" className="size-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="page-container flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-slate-200 py-6 text-xs leading-6 text-slate-500">
        <p>{t("footer.tagline")}</p>
        <a
          href="#top"
          className="inline-flex min-h-9 items-center gap-2 font-medium text-brand-blue hover:underline"
        >
          {t("footer.backToTop")}
          <Icon name="arrow" className="size-3 -rotate-90" />
        </a>
      </div>
    </footer>
  );
}
