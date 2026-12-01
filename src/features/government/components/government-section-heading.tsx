import { Icon } from "@/components/ui/icon";
import type { GovernmentSectionHeadingProps } from "@/features/government/types";

export function GovernmentSectionHeading({
  id,
  icon,
  badge,
  title,
  description,
}: GovernmentSectionHeadingProps) {
  return (
    <div className="mx-auto mb-9 max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-[10px] font-semibold tracking-wider text-brand-blue">
        <Icon name={icon} className="size-3.5" />
        {badge}
      </span>
      <h2 id={id} className="section-heading mt-4">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  );
}
