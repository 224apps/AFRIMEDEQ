import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, Zap, Heart, Target } from "lucide-react";
import { useI18n, type TKey } from "@/lib/i18n";
import { PageCta } from "@/components/PageCta";

export const Route = createFileRoute("/a-propos")({
  component: AboutPage,
});

const vision: Array<{ icon: typeof TrendingUp; t: TKey; d: TKey }> = [
  { icon: TrendingUp, t: "a.vision.growth.t", d: "a.vision.growth.d" },
  { icon: Zap, t: "a.vision.innovation.t", d: "a.vision.innovation.d" },
  { icon: Heart, t: "a.vision.impact.t", d: "a.vision.impact.d" },
];

const mission: Array<{ t: TKey; d: TKey }> = [
  { t: "mission.quality.t", d: "mission.quality.d" },
  { t: "mission.service.t", d: "mission.service.d" },
  { t: "mission.partnership.t", d: "mission.partnership.d" },
];

function AboutPage() {
  const { t } = useI18n();
  return (
    <>
      <section className="border-b border-border bg-surface-soft">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-base font-medium uppercase tracking-[0.18em] text-primary">{t("a.kicker")}</p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">{t("a.title")}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted-foreground">{t("a.welcome")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-base font-medium uppercase tracking-[0.18em] text-primary">{t("a.about.kicker")}</p>
          <h2 className="mt-3 font-display text-5xl font-semibold tracking-tight">{t("a.about.title")}</h2>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{t("a.about.text")}</p>
        </div>
      </section>

      <section className="bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-base font-medium uppercase tracking-[0.18em] text-primary">{t("a.vision.kicker")}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {vision.map((v) => (
              <div key={v.t} className="rounded-2xl border border-border bg-card p-8">
                <v.icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-3xl font-semibold">{t(v.t)}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{t(v.d)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-base font-medium uppercase tracking-[0.18em] text-primary">{t("a.mission.kicker")}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {mission.map((m, i) => (
            <div key={m.t} className="rounded-2xl border border-border bg-card p-8">
              <Target className="h-8 w-8 text-accent" strokeWidth={1.5} />
              <div className="mt-4 font-display text-3xl font-semibold text-accent/40">0{i + 1}</div>
              <h3 className="mt-2 font-display text-3xl font-semibold">{t(m.t)}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{t(m.d)}</p>
            </div>
          ))}
        </div>
      </section>
      <PageCta />
    </>
  );
}
