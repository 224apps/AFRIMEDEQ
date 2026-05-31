import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-pharmacy.jpg";
import { ArrowRight, TrendingUp, Zap, Stethoscope, Microscope, Pill, Activity, Phone, Mail, Globe } from "lucide-react";
import { useI18n, type TKey } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Afrimedeq — Équiper la santé guinéenne" },
      { name: "description", content: "AFRIMEDEQ : importation et distribution d'équipements médicaux certifiés pour hôpitaux, cliniques, pharmacies et laboratoires en Guinée." },
    ],
  }),
});

function HomePage() {
  const { t } = useI18n();

  const categories: Array<{ icon: typeof Stethoscope; tag: TKey; title: TKey; desc: TKey }> = [
    { icon: Stethoscope, tag: "cat.equipment.t", title: "cat.equipment.t", desc: "cat.equipment.d" },
    { icon: Pill, tag: "cat.supplies.t", title: "cat.supplies.t", desc: "cat.supplies.d" },
    { icon: Microscope, tag: "cat.laboratory.t", title: "cat.laboratory.t", desc: "cat.laboratory.d" },
    { icon: Activity, tag: "cat.imaging.t", title: "cat.imaging.t", desc: "cat.imaging.d" },
  ];

  const visionCards = [
    { icon: TrendingUp, title: "home.vision.growth.t", desc: "home.vision.growth.d", glass: true },
    { icon: Zap, title: "home.vision.innovation.t", desc: "home.vision.innovation.d", glass: false },
  ] as const;

  const missionCards = [
    { title: "mission.quality.t", desc: "mission.quality.d" },
    { title: "mission.service.t", desc: "mission.service.d" },
    { title: "mission.partnership.t", desc: "mission.partnership.d" },
  ] as const;

  return (
    <>
      <section className="relative flex flex-col bg-background lg:min-h-[90vh] lg:flex-row">
        <div className="relative flex w-full items-center justify-center px-4 py-12 sm:p-8 lg:w-1/2 lg:p-20">
          <div className="max-w-2xl">
            <h1 className="mb-6 font-display text-5xl font-extrabold leading-[1.05] text-foreground sm:text-6xl lg:mb-8 lg:text-7xl">
              {t("home.title.1")}{" "}
              <span className="relative text-primary">
                {t("home.title.accent")}
                <svg className="absolute -bottom-2 left-0 h-3 w-full text-accent/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0, 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </h1>

            <p className="mb-6 text-2xl font-medium leading-relaxed text-muted-foreground">{t("home.subtitle")}</p>
            <p className="mb-10 text-lg leading-relaxed text-muted-foreground">{t("home.welcome")}</p>

            <div className="flex flex-col gap-5 sm:flex-row">
              <Link
                to="/produits"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-primary px-10 py-5 text-lg font-bold text-primary-foreground shadow-xl shadow-primary/15 transition-all hover:bg-primary/90"
              >
                {t("home.cta.products")}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
              </Link>
              <Link
                to="/a-propos"
                className="inline-flex items-center justify-center rounded-2xl border-2 border-border bg-card px-10 py-5 text-lg text-center font-bold text-foreground transition-all hover:bg-secondary"
              >
                {t("home.cta.about")}
              </Link>
            </div>
          </div>
        </div>

        <div className="relative min-h-[320px] w-full overflow-hidden bg-muted sm:min-h-[420px] lg:min-h-[500px] lg:w-1/2">
          <img
            src={heroImg}
            alt={t("home.hero.alt")}
            className="absolute inset-0 h-full w-full object-cover"
            width={1200}
            height={800}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />

          <div className="absolute inset-x-6 bottom-6 flex flex-col gap-4 sm:inset-x-10 sm:bottom-10">
            <div className="flex flex-col gap-4 sm:flex-row">
              {visionCards.map((card) => (
                <div
                  key={card.title}
                  className={
                    card.glass
                      ? "flex-1 rounded-[2rem] border border-white/20 bg-white/10 p-8 backdrop-blur-md"
                      : "flex-1 rounded-[2rem] bg-card/95 p-8 shadow-2xl"
                  }
                >
                  <div
                    className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg ${
                      card.glass ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
                    }`}
                  >
                    <card.icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <h3 className={`mb-1 font-display text-2xl font-bold ${card.glass ? "text-white" : "text-primary"}`}>
                    {t(card.title)}
                  </h3>
                  <p className={`text-base ${card.glass ? "text-white/75" : "text-muted-foreground"}`}>{t(card.desc)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:py-32">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end lg:mb-20">
          <div className="max-w-2xl">
            <div className="mb-4 text-base font-bold uppercase tracking-widest text-accent">{t("cat.kicker")}</div>
            <h2 className="font-display text-5xl font-extrabold leading-tight text-foreground lg:text-6xl">{t("cat.title")}</h2>
          </div>
          <p className="max-w-sm text-lg font-medium text-muted-foreground">{t("cat.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {categories.map((c) => (
            <Link
              key={c.title}
              to="/produits"
              className="group block rounded-3xl border border-border bg-card p-1 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="relative mb-8 flex h-56 items-center justify-center overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-primary to-primary/80">
                <c.icon className="relative z-10 h-28 w-28 text-white transition-transform duration-700 group-hover:scale-110" strokeWidth={1.75} />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="rounded-lg bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                    {t(c.tag)}
                  </span>
                </div>
              </div>
              <div className="px-6 pb-8">
                <h3 className="mb-3 font-display text-2xl font-bold text-foreground">{t(c.title)}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">{t(c.desc)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-gradient-to-br from-primary to-primary/85 text-primary-foreground">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <div className="mb-4 text-base font-bold uppercase tracking-widest text-accent">{t("biz.kicker")}</div>
            <h2 className="font-display text-5xl font-extrabold leading-tight lg:text-6xl">{t("biz.title")}</h2>
            <p className="mt-5 max-w-xl text-xl text-primary-foreground/85">{t("biz.subtitle")}</p>
          </div>
          <div className="grid gap-5">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-bold">{t("biz.b2b.t")}</h3>
                <span className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">{t("biz.b2b.badge")}</span>
              </div>
              <p className="mt-3 text-base text-primary-foreground/80">{t("biz.b2b.d")}</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-bold">{t("biz.tender.t")}</h3>
                <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-bold">{t("cta.quote")}</span>
              </div>
              <p className="mt-3 text-base text-primary-foreground/80">{t("biz.tender.d")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24">
        <div className="mb-12">
          <div className="mb-4 text-base font-bold uppercase tracking-widest text-accent">{t("mission.kicker")}</div>
        </div>
        <div className="grid gap-10 lg:grid-cols-3">
          {missionCards.map((p, i) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card p-8">
              <div className="font-display text-5xl font-extrabold text-accent/30">0{i + 1}</div>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground">{t(p.title)}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{t(p.desc)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-24">
        <div id="contact-cta" className="relative overflow-hidden rounded-3xl bg-surface-hero p-8 text-white md:p-14">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-base font-bold uppercase tracking-[0.18em] text-white/70">{t("c.kicker")}</p>
              <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight md:text-5xl">{t("cta.title")}</h2>
              <p className="mt-4 max-w-xl text-lg text-white/85">{t("cta.text")}</p>

              <ul className="mt-8 space-y-3 text-base text-white/90">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  <a href="tel:+224613674730" className="hover:text-accent">
                    +224 613 67 47 30
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <a href="mailto:sales@afrimedeq.com" className="hover:text-accent">
                    sales@afrimedeq.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Globe className="h-4 w-4 shrink-0 text-accent" />
                  <a href="https://www.afrimedeq.com" className="hover:text-accent">
                    {t("footer.website")}
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch xl:items-end">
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
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3.5 text-base font-bold text-white/90 hover:bg-white/10"
              >
                {t("cta.services")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
