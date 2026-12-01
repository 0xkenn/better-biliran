import { bootstrapIcons } from "@/assets/icons/bootstrap-icons";
import type { IconProps } from "@/components/ui/types";

export function Icon({ name, className = "size-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      {bootstrapIcons[name].map((path) => (
        <path key={path.d} {...path} />
      ))}
    </svg>
  );
}
