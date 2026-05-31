import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Languages } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { SiteLogo } from "@/components/SiteLogo";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();

  const nav = [
    { to: "/produits", label: t("nav.products") },
    { to: "/services", label: t("nav.services") },
    { to: "/a-propos", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ] as const;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const navLink =
    "relative rounded-md px-4 py-2 text-base font-medium text-header-foreground/80 transition-colors hover:text-header-primary";
  const iconBtn =
    "inline-flex h-10 w-10 items-center justify-center rounded-full text-header-foreground/70 transition-colors hover:bg-header-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-header-primary/40";
  const pillBtn =
    "inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold uppercase tracking-wider text-header-foreground/80 transition-colors hover:bg-header-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-header-primary/40";

  return (
    <header className="site-header sticky top-0 z-50 border-b backdrop-blur-md supports-[backdrop-filter]:bg-header-background/95">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-header-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t("a11y.skip")}
      </a>

      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
          <SiteLogo fixedLight className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24" />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label={t("footer.nav")}>
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={navLink}
              activeProps={{
                className: cn(navLink, "text-header-primary after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-header-primary"),
              }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} className={pillBtn} aria-label={t("a11y.lang")}>
            <Languages className="h-3.5 w-3.5" /> {lang.toUpperCase()}
          </button>
          <button onClick={toggle} className={iconBtn} aria-label={t("a11y.theme")}>
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            to="/contact"
            hash="quote-form"
            className="ml-1 inline-flex h-10 items-center rounded-full bg-header-primary px-5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-header-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-header-primary/40 focus-visible:ring-offset-2"
          >
            {t("cta.quote")}
          </Link>
        </div>

        <div className="flex items-center gap-1 text-header-foreground lg:hidden">
          <Link
            to="/contact"
            hash="quote-form"
            className="mr-1 inline-flex h-10 items-center rounded-full bg-header-primary px-4 text-sm font-semibold text-white"
          >
            {t("cta.quote")}
          </Link>
          <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold"
            aria-label={t("a11y.lang")}
          >
            {lang.toUpperCase()}
          </button>
          <button onClick={toggle} className={iconBtn} aria-label={t("a11y.theme")}>
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className={iconBtn}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("nav.menu.close") : t("nav.menu.open")}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/30 lg:hidden"
            aria-label={t("nav.menu.close")}
            onClick={() => setOpen(false)}
          />
          <div id="mobile-nav" className="site-header relative z-50 border-t lg:hidden">
            <nav className="flex flex-col px-4 py-4 sm:px-6" aria-label={t("footer.nav")}>
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3.5 text-lg font-medium text-header-foreground/80 transition-colors hover:bg-header-secondary hover:text-header-primary"
                  activeProps={{ className: "rounded-lg px-2 py-3.5 text-lg font-semibold text-header-primary bg-header-secondary/60" }}
                >
                  {n.label}
                </Link>
              ))}
              <a
                href="tel:+224613674730"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full border border-header-border px-5 py-3 text-base font-medium text-header-foreground"
              >
                {t("cta.call")}
              </a>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
