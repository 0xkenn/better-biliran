import { Icon } from "@/components/ui/icon";
import { getSource } from "@/lib/public-data";
import { getTranslations } from "@/lib/i18n";

import type { OfficialSourceProps } from "@/features/government/types";

export async function OfficialSource({ official }: OfficialSourceProps) {
  const t = await getTranslations();
  return (
    <details>
      <summary className="min-h-11 cursor-pointer py-3 text-xs leading-5 text-slate-500 hover:text-brand-blue">
        {t("government.recordDetails")}
      </summary>
      <div className="pt-2 text-xs leading-6 text-slate-500">
        <p>
          <span className="font-medium">{t("government.evidence")}:</span> {official.evidencePeriod}
        </p>
        {official.notes.map((note) => (
          <p key={note} className="mt-2">
            {note}
          </p>
        ))}
        <ul className="mt-2 space-y-1">
          {official.sourceIds.map((id) => {
            const source = getSource(id);
            return (
              <li key={id}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-2 text-brand-blue underline decoration-blue-200 underline-offset-2"
                >
                  {source.title}
                  <Icon name="external" className="size-3" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </details>
  );
}
