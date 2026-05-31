import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type FeatureIconProps = {
  icon: LucideIcon;
  className?: string;
  interactive?: boolean;
  size?: "md" | "lg";
  accent?: boolean;
};

const sizes = {
  md: { box: "h-16 w-16", icon: "h-9 w-9" },
  lg: { box: "h-[4.5rem] w-[4.5rem]", icon: "h-10 w-10" },
};

export function FeatureIcon({ icon: Icon, className, interactive = false, size = "lg", accent = false }: FeatureIconProps) {
  const s = sizes[size];
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-2xl border-2 shadow-sm",
        s.box,
        accent
          ? "border-accent/30 bg-accent/15 text-accent"
          : "border-primary/25 bg-primary/15 text-primary",
        interactive &&
          (accent
            ? "transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground"
            : "transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"),
        className,
      )}
    >
      <Icon className={s.icon} strokeWidth={2.25} />
    </div>
  );
}
