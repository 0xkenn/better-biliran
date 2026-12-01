import { Icon } from "@/components/ui/icon";
import { Card, CardBody, CardFooter } from "@/components/ui/card";
import { ContactRow } from "@/components/ui/contact-row";
import { GovernmentSectionHeading } from "@/features/government/components/government-section-heading";
import { OfficialSource } from "@/features/government/components/official-source";
import { departments } from "@/features/government/data/government-data";
import { getSource, phoneHref } from "@/lib/public-data";
import { getTranslations } from "@/lib/i18n";

export async function GovernmentDepartments() {
  const t = await getTranslations();
  return (
    <section
      id="departments"
      aria-labelledby="departments-heading"
      className="border-y border-slate-200 bg-[#f6f8fc] py-14 sm:py-18"
    >
      <div className="page-container">
        <GovernmentSectionHeading
          id="departments-heading"
          icon="building"
          badge={t("government.departmentsBadge")}
          title={t("government.departmentsHeading")}
          description={t("government.departmentsDescription")}
        />
        <div className="card-grid sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => (
            <Card key={department.id}>
              <div className="flex min-w-0 flex-1">
                <div className="flex w-12 shrink-0 items-start justify-center rounded-l-[11px] bg-brand-blue py-6 text-white sm:w-15">
                  <Icon name={department.icon} className="size-6" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <CardBody>
                    <h3 className="card-title text-slate-900">{department.name}</h3>
                    {department.head && (
                      <div className="mt-4">
                        <p className="text-[11px] text-slate-500">{t("government.head")}</p>
                        <p className="mt-1 text-sm font-medium">{department.head.name}</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {department.head.position}
                        </p>
                        <div className="mt-3">
                          <OfficialSource official={department.head} />
                        </div>
                      </div>
                    )}
                    <div className="mt-auto space-y-2 pt-5">
                      {department.phones.map((phone) => (
                        <ContactRow
                          key={phone}
                          icon="phone"
                          value={phone}
                          href={phoneHref(phone)}
                        />
                      ))}
                      {department.emails.map((email) => (
                        <ContactRow
                          key={email}
                          icon="mail"
                          value={email}
                          href={`mailto:${email}`}
                        />
                      ))}
                    </div>
                  </CardBody>
                  <CardFooter>
                    <a
                      href={department.website ?? getSource(department.sourceIds[0]).url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold hover:underline"
                    >
                      {t("government.officeSource")}
                      <Icon name="external" className="size-3" />
                    </a>
                  </CardFooter>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
