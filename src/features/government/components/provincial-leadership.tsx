import { OfficialCard } from "@/components/cards/official-card";
import { GovernmentSectionHeading } from "@/features/government/components/government-section-heading";
import { OfficialSource } from "@/features/government/components/official-source";
import { leaders } from "@/lib/public-data";
import { getTranslations } from "@/lib/i18n";

export async function ProvincialLeadership() {
  const t = await getTranslations();
  const roles = [
    t("home.government.governor"),
    t("home.government.viceGovernor"),
    t("home.government.representative"),
  ];

  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="border-b border-slate-200 bg-[#f6f8fc] py-14 sm:py-18"
    >
      <div className="page-container">
        <GovernmentSectionHeading
          id="leadership-heading"
          icon="star"
          badge={t("government.leadershipBadge")}
          title={t("government.leadership")}
          description={t("government.leadershipDescription")}
        />
        <div className="card-grid md:grid-cols-2 lg:grid-cols-3">
          {leaders.map((leader, index) => (
            <OfficialCard
              key={leader.id}
              name={leader.name}
              position={roles[index]}
              contact={leader.contact}
            >
              <OfficialSource official={leader} />
            </OfficialCard>
          ))}
        </div>
        <p className="mt-4 text-xs leading-6 text-slate-500">{t("government.contactNote")}</p>
      </div>
    </section>
  );
}
