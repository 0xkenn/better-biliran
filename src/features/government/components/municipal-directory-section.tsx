import { OfficialCard } from "@/components/cards/official-card";
import { Card, CardBody } from "@/components/ui/card";
import { ContactRow } from "@/components/ui/contact-row";
import type { MunicipalDirectorySectionProps } from "@/features/government/types";
import { getTranslations } from "@/lib/i18n";
import { phoneHref } from "@/lib/public-data";

export async function MunicipalDirectorySection({
  id,
  title,
  description,
  officials,
  leadership = false,
}: MunicipalDirectorySectionProps) {
  const t = await getTranslations();
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28 py-8 sm:py-10">
      <div className="mb-5 max-w-3xl">
        <h2 id={`${id}-heading`} className="text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      </div>
      <div className="card-grid md:grid-cols-2">
        {officials.map((official) => {
          const hasContact = Boolean(
            official.contact?.phones.length || official.contact?.emails.length,
          );
          return leadership ? (
            <OfficialCard
              key={official.id}
              name={official.name}
              position={official.position}
              contact={official.contact}
            />
          ) : (
            <Card key={official.id}>
              <CardBody>
                <p className="text-xs font-semibold leading-6 text-brand-blue">
                  {official.position}
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-7 text-slate-900">
                  {official.name}
                </h3>
                <div className="mt-3 space-y-2">
                  {official.contact?.emails.map((email) => (
                    <ContactRow key={email} icon="mail" value={email} href={`mailto:${email}`} />
                  ))}
                  {official.contact?.phones.map((phone) => (
                    <ContactRow key={phone} icon="phone" value={phone} href={phoneHref(phone)} />
                  ))}
                  {official.contact?.address && (
                    <ContactRow icon="pin" value={official.contact.address} />
                  )}
                  {!hasContact && (
                    <p className="text-sm leading-6 text-slate-500">
                      {t("government.directory.noContact")}
                    </p>
                  )}
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
