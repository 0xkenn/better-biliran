import { Icon } from "@/components/ui/icon";
import { getContact, phoneHref } from "@/lib/public-data";
import { getTranslations } from "@/lib/i18n";

export async function HotlineBar() {
  const t = await getTranslations();
  const hotlines = [
    { id: "police-biliran", icon: "shield", label: t("hotlines.police") },
    { id: "bfp-biliran", icon: "fire", label: t("hotlines.fire") },
    { id: "pdrrmo", icon: "warning", label: t("hotlines.disaster") },
    { id: "coast-guard-biliran", icon: "rescue", label: t("hotlines.coastGuard") },
    { id: "hospital-emergency-room", icon: "health", label: t("hotlines.hospital") },
  ] as const;

  return (
    <nav aria-label={t("hotlines.label")} className="bg-[#d00000] text-white">
      <div className="page-container">
        <ul className="flex min-h-12 items-center gap-3 overflow-x-auto py-2 [scrollbar-width:thin] [scrollbar-color:#ffffff60_transparent] lg:justify-center">
          {hotlines.map((hotline) => {
            const contact = getContact(hotline.id);
            const phone = contact.phones[0];
            return (
              <li key={hotline.id} className="shrink-0">
                <a
                  href={phoneHref(phone)}
                  aria-label={`${contact.name}: ${phone}`}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-xs font-medium whitespace-nowrap transition-colors hover:bg-black/15 focus-visible:outline-white"
                >
                  <Icon name={hotline.icon} className="size-3" />
                  <span>
                    {hotline.label}: {phone}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
