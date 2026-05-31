import { createFileRoute } from "@tanstack/react-router";
import { Building2, Percent, FileText, ShieldCheck, Truck, Handshake } from "lucide-react";
import { useI18n, type TKey } from "@/lib/i18n";
import { FeatureIcon } from "@/components/FeatureIcon";
import { PageCta } from "@/components/PageCta";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

const services: Array<{ icon: typeof Building2; t: TKey; d: TKey }> = [
  { icon: Building2, t: "s.b2b.t", d: "s.b2b.d" },
  { icon: Percent, t: "s.pricing.t", d: "s.pricing.d" },
  { icon: FileText, t: "s.tender.t", d: "s.tender.d" },
  { icon: ShieldCheck, t: "s.cert.t", d: "s.cert.d" },
  { icon: Truck, t: "s.delivery.t", d: "s.delivery.d" },
  { icon: Handshake, t: "s.partner.t", d: "s.partner.d" },
];

function ServicesPage() {
  const { t } = useI18n();
  return (
    <>
      <section className="border-b border-border bg-surface-soft">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-base font-medium uppercase tracking-[0.18em] text-primary">{t("s.kicker")}</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">{t("s.title")}</h1>
          <p className="mt-6 max-w-2xl text-xl text-muted-foreground">{t("s.subtitle")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.t} className="group rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
              <FeatureIcon icon={s.icon} interactive />
              <h3 className="mt-6 font-display text-2xl font-semibold">{t(s.t)}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{t(s.d)}</p>
            </div>
          ))}
        </div>
      </section>
      <PageCta />
    </>
  );
}
