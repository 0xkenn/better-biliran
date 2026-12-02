import Image from "next/image";
import Link from "next/link";
import { HotlineBar } from "@/components/layout/hotline-bar";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { Icon } from "@/components/ui/icon";
import { getTranslations } from "@/lib/i18n";
import type { SiteHeaderProps } from "@/components/layout/types";

export async function SiteHeader({ activePage = "home" }: SiteHeaderProps) {
  const t = await getTranslations();
  const homeAnchor = activePage === "home" ? "" : "/";
  const activeHref = activePage === "home" ? "/" : `/${activePage}`;
  const links = [
    { href: "/", label: t("navigation.home") },
    { href: "/government", label: t("navigation.government") },
    {
      href: "/municipalities",
      label: t("navigation.municipalities"),
    },
    { href: "/statistics", label: t("navigation.statistics") },
    { href: `${homeAnchor}#transparency`, label: t("navigation.transparency") },
    { href: `${homeAnchor}#contact`, label: t("navigation.contact") },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t("navigation.skip")}
      </a>
      <HotlineBar />
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="page-container relative flex h-22 items-center justify-between gap-3 sm:gap-5">
          <Link
            href="/"
            aria-label={t("navigation.brandHome")}
            className="flex shrink-0 items-center gap-2 sm:gap-3"
          >
            <Image
              src="/images/logos/better-biliran-icon.png"
              alt=""
              width={52}
              height={52}
              sizes="52px"
              loading="eager"
              className="size-11 sm:size-13"
            />
            <span>
              <span className="block text-lg font-extrabold tracking-tight text-brand-blue sm:text-xl">
                Better Biliran<span className="text-[#b77c00]">.</span>
              </span>
              <span className="mt-0.5 hidden text-[11px] font-medium tracking-[0.07em] text-slate-500 min-[420px]:block">
                {t("navigation.tagline")}
              </span>
            </span>
          </Link>
          <nav
            aria-label={t("navigation.primary")}
            className="hidden items-center gap-5 text-sm font-medium xl:flex"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={link.href === activeHref ? "page" : undefined}
                className={`border-b-2 py-3 transition-colors hover:text-brand-blue ${link.href === activeHref ? "border-brand-yellow text-brand-blue" : "border-transparent text-slate-600 hover:border-brand-yellow"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={`${homeAnchor}#directory-search`}
            className="hidden min-h-11 items-center gap-2 rounded-lg bg-brand-blue px-4 text-sm font-semibold text-white hover:bg-blue-900 xl:inline-flex"
          >
            <Icon name="search" className="size-4" />
            {t("navigation.search")}
          </a>
          <MobileNavigation
            links={links}
            openLabel={t("navigation.openMenu")}
            closeLabel={t("navigation.closeMenu")}
            navigationLabel={t("navigation.primary")}
          />
        </div>
      </header>
    </>
  );
}
