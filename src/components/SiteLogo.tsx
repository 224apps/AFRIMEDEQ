import logoLight from "@/assets/afrimedeq-logo-light.png";
import logoDark from "@/assets/afrimedeq-logo-dark.png";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
  /** Keep the light logo (for the always-white header bar). */
  fixedLight?: boolean;
};

export function SiteLogo({ className, fixedLight = false }: SiteLogoProps) {
  if (fixedLight) {
    return (
      <img
        src={logoLight}
        alt="Afrimedeq"
        width={128}
        height={128}
        className={cn("object-contain", className)}
      />
    );
  }

  return (
    <>
      <img
        src={logoLight}
        alt="Afrimedeq"
        width={128}
        height={128}
        className={cn("object-contain dark:hidden", className)}
      />
      <img
        src={logoDark}
        alt="Afrimedeq"
        width={128}
        height={128}
        className={cn("hidden object-contain dark:block", className)}
      />
    </>
  );
}
