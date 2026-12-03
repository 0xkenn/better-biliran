import { Icon } from "@/components/ui/icon";
import type { DirectorySourcesProps } from "@/features/government/types";
import { getTranslations } from "@/lib/i18n";
import { formatDate, getSource } from "@/lib/public-data";

export async function DirectorySources({
  officials,
  checkedAt,
  municipal = false,
}: DirectorySourcesProps) {
  const t = await getTranslations();
  const sourceIds = [...new Set(officials.flatMap((official) => official.sourceIds))];
  const notes = [...new Set(officials.flatMap((official) => official.notes))];
  const periods = [
    ...new Set(
      officials.flatMap((official) => (official.evidencePeriod ? [official.evidencePeriod] : [])),
    ),
  ];

  return (
    <details id="directory-sources" className="card-surface mb-8 scroll-mt-28">
      <summary className="cursor-pointer px-5 py-4 text-sm font-semibold">
        {t("government.directory.sourcesTitle")}
        <span className="ml-2 inline-block text-xs font-normal text-slate-500">
          {t("government.directory.checked", { date: formatDate(checkedAt) })}
        </span>
      </summary>
      <div className="space-y-5 border-t border-slate-200 px-5 py-5 text-sm leading-6 text-slate-600">
        <p>
          {municipal ? t("government.directory.coverage") : t("government.referencesDescription")}
        </p>
        <ul className="space-y-5">
          {sourceIds.map((id) => {
            const source = getSource(id);
            const records = officials.filter((official) => official.sourceIds.includes(id));
            return (
              <li key={id}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-2 font-medium text-brand-blue underline underline-offset-4"
                >
                  {source.title}
                  <Icon name="external" className="size-3 shrink-0" />
                </a>
                <p className="text-xs">{source.publisher}</p>
                <p className="mt-1 text-xs">
                  {t("government.directory.appliesTo")}:{" "}
                  {records.map((official) => official.name).join(", ")}
                </p>
              </li>
            );
          })}
        </ul>
        <div>
          <h3 className="font-semibold text-brand-blue">{t("government.evidence")}</h3>
          <dl className="mt-2 space-y-3 text-xs">
            {periods.map((period) => (
              <div key={period}>
                <dt className="font-medium">{period}</dt>
                <dd>
                  {officials
                    .filter((official) => official.evidencePeriod === period)
                    .map((official) => official.name)
                    .join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {notes.length > 0 && (
          <div>
            <h3 className="font-semibold text-brand-blue">
              {t("government.directory.recordNotes")}
            </h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-xs">
              {notes.map((note) => (
                <li key={note}>
                  <span className="font-medium">
                    {officials
                      .filter((official) =>
                        official.notes.some((recordNote) => recordNote === note),
                      )
                      .map((official) => official.name)
                      .join(", ")}
                    :{" "}
                  </span>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}
        {municipal && <p>{t("government.directory.gaps")}</p>}
        <p>{t("government.directory.contactNote")}</p>
      </div>
    </details>
  );
}
