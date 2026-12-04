import { HardHat, Languages, Mail, MapPin, Phone, Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SiteLogo } from "@/components/SiteLogo";

export function UnderConstruction() {
  const { t, lang, setLang } = useI18n();

  return (
    <main id="main-content" className="flex min-h-screen flex-col bg-surface-soft">
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-4 sm:px-6">
        <header className="flex items-center justify-between py-5">
          <SiteLogo fixedLight className="h-16 w-16 sm:h-20 sm:w-20" />
          <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold uppercase tracking-wider text-foreground/80 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            aria-label={t("a11y.lang")}
          >
            <Languages className="h-3.5 w-3.5" /> {lang.toUpperCase()}
          </button>
        </header>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="mx-auto w-full max-w-2xl rounded-3xl border border-border bg-card p-8 text-center shadow-[var(--shadow-elegant)] sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <HardHat className="h-8 w-8" strokeWidth={2} aria-hidden />
            </div>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 text-sm font-bold uppercase tracking-[0.18em] text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
              {t("uc.kicker")}
            </p>

            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
              {t("uc.title")}
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{t("uc.text")}</p>

            <div className="mt-8 border-t border-border pt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">{t("uc.contact")}</p>
              <ul className="mt-4 space-y-2.5 text-base text-foreground">
                <li className="flex flex-wrap items-center justify-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span>{t("footer.address")}</span>
                </li>
                <li className="flex flex-wrap items-center justify-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <a href="tel:+224613674730" className="transition-colors hover:text-primary">
                    +224 613 67 47 30
                  </a>
                </li>
                <li className="flex flex-wrap items-center justify-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <a href="mailto:sales@afrimedeq.com" className="transition-colors hover:text-primary">
                    sales@afrimedeq.com
                  </a>
                </li>
                <li className="flex flex-wrap items-center justify-center gap-2">
                  <Globe className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <a href="https://www.afrimedeq.com" className="transition-colors hover:text-primary">
                    {t("footer.website")}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <footer className="py-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AFRIMEDEQ SARL. {t("footer.rights")}
        </footer>
      </div>
    </main>
  );
}
