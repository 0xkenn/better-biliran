import { Icon } from "@/components/ui/icon";
import type { ContactRowProps } from "@/components/ui/types";

export function ContactRow({ icon, value, href }: ContactRowProps) {
  const content = (
    <>
      <Icon name={icon} className="mt-0.5 size-4 text-brand-blue" />
      <span className="min-w-0 [overflow-wrap:anywhere]">{value}</span>
    </>
  );
  const className =
    "flex min-h-11 items-start gap-2.5 rounded-lg bg-slate-50 px-3 py-2.5 text-sm leading-6 text-slate-600";

  return href ? (
    <a
      href={href}
      className={`${className} transition-colors hover:bg-blue-50 hover:text-brand-blue`}
    >
      {content}
    </a>
  ) : (
    <p className={className}>{content}</p>
  );
}
