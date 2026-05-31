import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function PageCta() {
  const { t } = useI18n();

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 pt-4">
      <div className="relative overflow-hidden rounded-3xl bg-surface-hero p-8 text-white md:p-12">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-base font-bold uppercase tracking-[0.18em] text-white/70">{t("c.kicker")}</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight md:text-5xl">{t("cta.title")}</h2>
            <p className="mt-4 text-lg text-white/85">{t("cta.text")}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Link
              to="/contact"
              hash="quote-form"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-bold text-accent-foreground transition-transform hover:scale-[1.02]"
            >
              {t("cta.quote")} <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+224613674730"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-base font-bold text-white backdrop-blur-sm hover:bg-white/20"
            >
              <Phone className="h-4 w-4" /> {t("cta.call")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
