import type { ComponentPropsWithoutRef, SVGProps } from "react";
import type { bootstrapIcons } from "@/assets/icons/bootstrap-icons";

export type IconName = keyof typeof bootstrapIcons;

export type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
};

export type CardProps = ComponentPropsWithoutRef<"article"> & {
  tone?: "default" | "brand";
};

export type CardSectionProps = ComponentPropsWithoutRef<"div">;

export type ContactRowProps = {
  icon: IconName;
  value: string;
  href?: string;
};
