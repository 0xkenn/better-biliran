import type { CardProps, CardSectionProps } from "@/components/ui/types";

export function Card({ className = "", tone = "default", children, ...props }: CardProps) {
  return (
    <article
      className={`card-surface flex h-full min-w-0 flex-col ${className}`}
      data-tone={tone}
      {...props}
    >
      {children}
    </article>
  );
}

export function CardBody({ className = "", children, ...props }: CardSectionProps) {
  return (
    <div className={`flex min-w-0 flex-1 flex-col p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className = "", children, ...props }: CardSectionProps) {
  return (
    <div
      className={`mt-auto border-t border-slate-200 px-6 py-4 ${className}`}
      data-card-footer
      {...props}
    >
      {children}
    </div>
  );
}
