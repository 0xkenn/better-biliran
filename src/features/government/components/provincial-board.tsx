import { GovernmentSectionHeading } from "@/features/government/components/government-section-heading";
import { OfficialSource } from "@/features/government/components/official-source";
import { boardMembers } from "@/features/government/data/government-data";
import { Icon } from "@/components/ui/icon";
import { Card, CardBody, CardFooter } from "@/components/ui/card";
import { getTranslations } from "@/lib/i18n";

export async function ProvincialBoard() {
  const t = await getTranslations();
  return (
    <section
      id="provincial-board"
      aria-labelledby="board-heading"
      className="page-container py-14 sm:py-18"
    >
      <GovernmentSectionHeading
        id="board-heading"
        icon="users"
        badge={t("government.legislativeBadge")}
        title={t("government.boardHeading")}
        description={t("government.boardDescription")}
      />
      <div className="card-grid sm:grid-cols-2 lg:grid-cols-3">
        {boardMembers.map((member) => (
          <Card key={member.id} className="border-l-[3px] border-l-brand-blue">
            <CardBody>
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-medium">
                  {member.district ?? member.termLabel}
                </span>
                <Icon name="badge" className="size-5 text-blue-800/60" />
              </div>
              <h3 className="card-title text-slate-900">{member.name}</h3>
              <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">{member.position}</p>
            </CardBody>
            <CardFooter>
              <OfficialSource official={member} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
