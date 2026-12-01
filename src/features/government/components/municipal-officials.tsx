import { Icon } from "@/components/ui/icon";
import { Card, CardBody } from "@/components/ui/card";
import { GovernmentSectionHeading } from "@/features/government/components/government-section-heading";
import { OfficialSource } from "@/features/government/components/official-source";
import { municipalities } from "@/lib/public-data";
import { getTranslations } from "@/lib/i18n";

export async function MunicipalOfficials() {
  const t = await getTranslations();
  return (
    <section
      id="municipalities"
      aria-labelledby="municipal-officials-heading"
      className="page-container py-14 sm:py-18"
    >
      <GovernmentSectionHeading
        id="municipal-officials-heading"
        icon="pin"
        badge={t("government.municipalitiesBadge")}
        title={t("government.municipalitiesHeading")}
        description={t("government.municipalitiesDescription")}
      />
      <div className="card-grid sm:grid-cols-2 lg:grid-cols-4">
        {municipalities.map((municipality) => (
          <Card key={municipality.name}>
            <h3 className="card-title flex items-center gap-2 rounded-t-[11px] border-b border-slate-200 bg-blue-50/60 px-6 py-5">
              <Icon name="pin" className="size-4" />
              {municipality.name}
            </h3>
            <CardBody className="divide-y divide-slate-200 py-0">
              {municipality.officials.map((official) => (
                <div key={official.id} className="flex flex-1 flex-col py-6">
                  <p className="text-[11px] text-slate-500">{official.position}</p>
                  <p className="mt-2 min-h-12 text-sm font-semibold leading-6 text-slate-900">
                    {official.name}
                  </p>
                  <div className="mt-auto pt-3">
                    <OfficialSource official={official} />
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>
        ))}
      </div>
      <p className="mt-5 text-center text-xs leading-6 text-slate-500">
        {t("government.municipalCoverage")}
      </p>
    </section>
  );
}
