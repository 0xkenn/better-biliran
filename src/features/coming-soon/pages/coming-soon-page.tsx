import { BrandLogo } from "@/components/branding/brand-logo";
import { SiteFooter } from "@/components/layout/site-footer";
import { getTranslations } from "@/lib/i18n";

export async function ComingSoonPage() {
  const t = await getTranslations();

  return (
    <div className="flex min-h-svh flex-col border-t-8 border-brand-blue bg-white px-6 font-sans text-brand-blue sm:px-10">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center py-16 text-center sm:py-20">
        <BrandLogo
          className="mb-12 max-w-100 sm:mb-16"
          sizes="(max-width: 448px) calc(100vw - 48px), 400px"
          loading="eager"
        />

        <p className="mb-5 flex items-center gap-3 text-sm font-medium tracking-[0.16em] text-brand-blue uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-brand-yellow" />
          {t("comingSoon.status")}
          <span aria-hidden="true" className="h-px w-6 bg-brand-yellow" />
        </p>

        <h1 className="text-4xl leading-[1.12] font-semibold tracking-tight text-balance whitespace-pre-line text-brand-blue sm:text-6xl">
          {t("comingSoon.heading")}
        </h1>
        <p className="mt-6 max-w-sm text-base leading-7 whitespace-pre-line text-slate-600 sm:text-lg">
          {t("comingSoon.message")}
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
