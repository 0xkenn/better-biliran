import { Card, CardBody, CardFooter } from "@/components/ui/card";
import { ContactRow } from "@/components/ui/contact-row";
import { Icon } from "@/components/ui/icon";
import type { OfficialCardProps } from "@/components/cards/types";
import { phoneHref } from "@/lib/public-data";

export function OfficialCard({
  name,
  position,
  contact,
  compact = false,
  children,
}: OfficialCardProps) {
  return (
    <Card>
      <CardBody className="items-center text-center">
        <div className="flex min-h-9 items-center" data-card-header>
          <p className="rounded-full bg-brand-blue px-3.5 py-1.5 text-xs leading-5 font-semibold text-white">
            {position}
          </p>
        </div>
        <h3 className="mt-3 text-xl leading-7 font-semibold tracking-tight text-slate-900">
          {name}
        </h3>
        <div className="mt-3 w-full space-y-1">
          {(compact ? contact?.emails.slice(0, 1) : contact?.emails)?.map((email) => (
            <a
              key={email}
              href={`mailto:${email}`}
              className="flex min-h-9 items-center justify-center gap-2 py-1 text-sm leading-6 text-slate-600 hover:text-brand-blue hover:underline"
            >
              <Icon name="mail" className="size-3.5" />
              <span className="min-w-0 [overflow-wrap:anywhere]">{email}</span>
            </a>
          ))}
          {(compact ? contact?.phones.slice(0, 1) : contact?.phones)?.map((phone) => (
            <a
              key={phone}
              href={phoneHref(phone)}
              className="flex min-h-9 items-center justify-center gap-2 py-1 text-sm leading-6 text-slate-600 hover:text-brand-blue hover:underline"
            >
              <Icon name="phone" className="size-3.5" />
              {phone}
            </a>
          ))}
        </div>
        {!compact && contact?.address && (
          <div className="mt-auto w-full pt-4 text-left">
            <ContactRow icon="pin" value={contact.address} />
          </div>
        )}
      </CardBody>
      {children && <CardFooter>{children}</CardFooter>}
    </Card>
  );
}
