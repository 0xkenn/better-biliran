import { Icon } from "@/components/ui/icon";
import { collection } from "@/features/home/data/home-data";
import { getContact, getSource, phoneHref } from "@/lib/public-data";
import { getTranslations } from "@/lib/i18n";

export async function ContactSection() {
  const t = await getTranslations();
  const office = getContact("governor-office");
  const hotlines = [
    { id: "police-biliran", label: t("home.contact.police") },
    { id: "bfp-biliran", label: t("home.contact.fire") },
    { id: "pdrrmo", label: t("home.contact.disaster") },
    { id: "hospital-emergency-room", label: t("home.contact.hospital") },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-slate-200 bg-[#f6f8fc] py-14 sm:py-18"
    >
      <div className="page-container">
        <p className="eyebrow">{t("home.contact.eyebrow")}</p>
        <h2 id="contact-heading" className="section-heading mt-3">
          {t("home.contact.heading")}
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">{t("home.contact.description")}</p>
        <div className="mt-8 grid gap-7 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div className="card-surface p-6">
            <h3 className="card-title text-slate-900">{t("home.contact.office")}</h3>
            <p className="mt-1 text-xs text-slate-500">{t("home.contact.officeNote")}</p>
            <address className="mt-6 space-y-5 text-sm not-italic">
              <div className="flex items-start gap-3">
                <Icon name="phone" className="mt-1 size-4 text-slate-400" />
                <div>
                  <span className="block text-[11px] text-slate-500">
                    {t("home.contact.phone")}
                  </span>
                  {office.phones.map((phone) => (
                    <a
                      key={phone}
                      href={phoneHref(phone)}
                      className="block min-h-9 py-2 font-medium hover:underline"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="mail" className="mt-1 size-4 text-slate-400" />
                <div className="min-w-0">
                  <span className="block text-[11px] text-slate-500">
                    {t("home.contact.email")}
                  </span>
                  <a
                    href={`mailto:${office.emails[0]}`}
                    className="block min-h-10 py-2 leading-6 break-all hover:underline"
                  >
                    {office.emails[0]}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="pin" className="mt-1 size-4 text-slate-400" />
                <div>
                  <span className="block text-[11px] text-slate-500">
                    {t("home.contact.address")}
                  </span>
                  <p className="mt-2 max-w-xs leading-6">{office.address}</p>
                </div>
              </div>
            </address>
          </div>
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
              <Icon name="shield" className="size-4" />
              {t("home.contact.emergency")}
            </h3>
            <div className="card-grid sm:grid-cols-2">
              {hotlines.map((hotline) => {
                const contact = getContact(hotline.id);
                return (
                  <div key={hotline.id} className="card-surface p-6">
                    <p className="text-xs font-medium text-slate-500">{hotline.label}</p>
                    <a
                      href={phoneHref(contact.phones[0])}
                      aria-label={`${contact.name}: ${contact.phones[0]}`}
                      className="mt-2 flex min-h-11 items-center justify-between gap-2 text-base font-semibold hover:underline"
                    >
                      {contact.phones[0]}
                      <Icon name="phone" className="size-3.5 text-blue-800/70" />
                    </a>
                  </div>
                );
              })}
            </div>
            <a
              href={getSource("province-contacts").url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
            >
              {t("home.contact.directory")}
              <Icon name="external" className="size-3.5" />
            </a>
            <p className="mt-3 max-w-lg text-xs leading-6 text-slate-500">
              {t("home.contact.note", { date: collection.checkedAt })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
