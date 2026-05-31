import { Link } from "@tanstack/react-router";
import { Mail, Phone, Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SiteLogo } from "@/components/SiteLogo";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="site-footer border-t">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <SiteLogo fixedLight className="h-24 w-24 lg:h-32 lg:w-32" />
          <p className="mt-5 max-w-md text-base leading-relaxed text-footer-muted">{t("footer.about")}</p>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-footer-foreground">{t("footer.nav")}</h4>
          <ul className="mt-4 space-y-2 text-base text-footer-muted">
            <li>
              <Link to="/produits" className="hover:text-footer-primary">
                {t("nav.products")}
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-footer-primary">
                {t("nav.services")}
              </Link>
            </li>
            <li>
              <Link to="/a-propos" className="hover:text-footer-primary">
                {t("nav.about")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-footer-primary">
                {t("nav.contact")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-footer-foreground">{t("footer.contact")}</h4>
          <ul className="mt-4 space-y-3 text-base text-footer-muted">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-footer-primary" />
              <a href="tel:+224613674730" className="inline-flex min-h-10 items-center hover:text-footer-primary">
                +224 613 67 47 30
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-footer-primary" />
              <a href="mailto:sales@afrimedeq.com" className="inline-flex min-h-10 items-center break-all hover:text-footer-primary">
                sales@afrimedeq.com
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Globe className="mt-0.5 h-4 w-4 text-footer-primary" />
              <a href="https://www.afrimedeq.com" className="hover:text-footer-primary">
                {t("footer.website")}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-footer-border">
        <div className="mx-auto max-w-[1400px] px-6 py-6 text-sm text-footer-muted">
          © {new Date().getFullYear()} AFRIMEDEQ SARL. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}
