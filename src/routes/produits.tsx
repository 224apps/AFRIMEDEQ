import { createFileRoute } from "@tanstack/react-router";
import { Stethoscope, Microscope, Pill, Activity } from "lucide-react";
import { useI18n, type TKey } from "@/lib/i18n";
import { FeatureIcon } from "@/components/FeatureIcon";
import { PageCta } from "@/components/PageCta";

export const Route = createFileRoute("/produits")({
  component: ProduitsPage,
});

const cats: Array<{ icon: typeof Stethoscope; title: TKey; desc: TKey; accent?: boolean }> = [
  { icon: Stethoscope, title: "cat.equipment.t", desc: "cat.equipment.d", accent: true },
  { icon: Pill, title: "cat.supplies.t", desc: "cat.supplies.d", accent: true },
  { icon: Microscope, title: "cat.laboratory.t", desc: "cat.laboratory.d", accent: true },
  { icon: Activity, title: "cat.imaging.t", desc: "cat.imaging.d", accent: true },
];

function ProduitsPage() {
  const { t } = useI18n();
  return (
    <>
      <section className="border-b border-border bg-surface-soft">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-base font-medium uppercase tracking-[0.18em] text-primary">{t("p.kicker")}</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">{t("p.title")}</h1>
          <p className="mt-6 max-w-2xl text-xl text-muted-foreground">{t("p.subtitle")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {cats.map((c) => (
            <div key={c.title} className="rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-[var(--shadow-card)]">
              <div className="flex items-start gap-5">
                <FeatureIcon icon={c.icon} accent={c.accent} />
                <div>
                  <h2 className="font-display text-3xl font-semibold">{t(c.title)}</h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">{t(c.desc)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <PageCta />
    </>
  );
}
