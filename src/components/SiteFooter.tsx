import { Link } from "@tanstack/react-router";
import { Mail, Phone, Globe, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SiteLogo } from "@/components/SiteLogo";

const footerNav = [
  { to: "/", labelKey: "nav.home" as const },
  { to: "/produits", labelKey: "nav.products" as const },
  { to: "/services", labelKey: "nav.services" as const },
  { to: "/a-propos", labelKey: "nav.about" as const },
  { to: "/contact", labelKey: "nav.contact" as const },
] as const;

const linkClass = "transition-colors hover:text-footer-primary";

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="site-footer mt-auto border-t">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12">
        <div className="sm:col-span-2 lg:col-span-5">
          <Link to="/" className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-footer-primary/40">
            <SiteLogo fixedLight className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24" />
          </Link>
          <p className="mt-4 max-w-md text-base leading-relaxed text-footer-muted">{t("footer.about")}</p>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-display text-base font-semibold text-footer-foreground">{t("footer.nav")}</h4>
          <ul className="mt-4 space-y-2.5 text-base text-footer-muted">
            {footerNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-4">
          <h4 className="font-display text-base font-semibold text-footer-foreground">{t("footer.contact")}</h4>
          <ul className="mt-4 space-y-3 text-base text-footer-muted">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-footer-primary" aria-hidden />
              <span>{t("footer.address")}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-footer-primary" aria-hidden />
              <a href="tel:+224613674730" className={linkClass}>
                +224 613 67 47 30
              </a>
            </li>
            <li className="flex items-center gap-2.5 min-w-0">
              <Mail className="h-4 w-4 shrink-0 text-footer-primary" aria-hidden />
              <a href="mailto:sales@afrimedeq.com" className={`${linkClass} whitespace-nowrap`}>
                sales@afrimedeq.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 shrink-0 text-footer-primary" aria-hidden />
              <a href="https://www.afrimedeq.com" className={linkClass}>
                {t("footer.website")}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-footer-border">
        <div className="mx-auto max-w-[1400px] px-4 py-6 text-center text-sm text-footer-muted sm:px-6 sm:text-left">
          © {new Date().getFullYear()} AFRIMEDEQ SARL. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}
