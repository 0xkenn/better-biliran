import { getTranslations } from "@/lib/i18n";

export async function SiteFooter() {
  const t = await getTranslations();

  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-brand-blue/15 py-6 text-center text-sm text-slate-500 sm:justify-between">
      <p>{t("footer.tagline")}</p>
      <p>BetterBiliran.org</p>
    </footer>
  );
}
