import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, Clock, Globe, Send } from "lucide-react";
import { toast } from "sonner";
import { useI18n, type TKey } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Afrimedeq — Contact" },
      { name: "description", content: "Contactez Afrimedeq pour vos projets d'équipements médicaux en Guinée." },
    ],
  }),
});

function ContactPage() {
  const { t } = useI18n();
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(`AFRIMEDEQ — ${data.get("type")}`);
    const body = encodeURIComponent(
      [
        `${t("c.f.name")}: ${data.get("name")}`,
        `${t("c.f.org")}: ${data.get("org") || "—"}`,
        `${t("c.f.email")}: ${data.get("email")}`,
        `${t("c.f.phone")}: ${data.get("phone") || "—"}`,
        `${t("c.f.type")}: ${data.get("type")}`,
        "",
        `${t("c.f.message")}:`,
        String(data.get("message") ?? ""),
      ].join("\n"),
    );
    setSending(true);
    window.location.href = `mailto:sales@afrimedeq.com?subject=${subject}&body=${body}`;
    toast.success(t("c.toast"));
    form.reset();
    setTimeout(() => setSending(false), 600);
  };

  const cards: Array<{ icon: typeof Phone; title: TKey; text: string | TKey; href?: string; isKey?: boolean }> = [
    { icon: Phone, title: "c.phone", text: "+224 613 67 47 30", href: "tel:+224613674730" },
    { icon: Mail, title: "c.email", text: "sales@afrimedeq.com", href: "mailto:sales@afrimedeq.com" },
    { icon: Globe, title: "c.website", text: "footer.website", href: "https://www.afrimedeq.com", isKey: true },
    { icon: Clock, title: "c.hours", text: "c.hours.v", isKey: true },
  ];

  return (
    <>
      <section className="border-b border-border bg-surface-soft">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <p className="text-base font-medium uppercase tracking-[0.18em] text-primary">{t("c.kicker")}</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">{t("c.title")}</h1>
          <p className="mt-6 max-w-2xl text-xl text-muted-foreground">{t("c.subtitle")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="tel:+224613674730"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] hover:bg-primary-glow"
            >
              <Phone className="h-4 w-4" /> {t("cta.call")}
            </a>
            <a
              href="mailto:sales@afrimedeq.com"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-base font-semibold text-foreground hover:bg-secondary"
            >
              <Mail className="h-4 w-4" /> {t("cta.email")}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const content = (
              <>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base font-semibold">{t(c.title)}</div>
                  <div className="mt-1 break-words text-base text-muted-foreground">
                    {c.isKey ? t(c.text as TKey) : (c.text as string)}
                  </div>
                </div>
              </>
            );

            return c.href ? (
              <a
                key={c.title}
                href={c.href}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30 hover:bg-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {content}
              </a>
            ) : (
              <div key={c.title} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
                {content}
              </div>
            );
          })}
        </div>

        <form
          id="quote-form"
          onSubmit={onSubmit}
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8"
        >
          <h2 className="font-display text-3xl font-semibold">{t("cta.quote")}</h2>
          <p className="mt-2 text-base text-muted-foreground">{t("cta.text")}</p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Field label={t("c.f.name")} name="name" autoComplete="name" required />
            <Field label={t("c.f.org")} name="org" autoComplete="organization" />
            <Field label={t("c.f.email")} name="email" type="email" autoComplete="email" required />
            <Field label={t("c.f.phone")} name="phone" type="tel" autoComplete="tel" />
          </div>
          <div className="mt-5">
            <label htmlFor="request-type" className="mb-1.5 block text-base font-medium text-foreground">
              {t("c.f.type")}
            </label>
            <select
              id="request-type"
              name="type"
              className="w-full rounded-lg border border-input bg-background px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
            >
              <option>{t("c.f.type.1")}</option>
              <option>{t("c.f.type.2")}</option>
              <option>{t("c.f.type.3")}</option>
              <option>{t("c.f.type.4")}</option>
              <option>{t("c.f.type.5")}</option>
            </select>
          </div>
          <div className="mt-5">
            <label htmlFor="message" className="mb-1.5 block text-base font-medium text-foreground">
              {t("c.f.message")}
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full rounded-lg border border-input bg-background px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-medium text-primary-foreground shadow-[var(--shadow-elegant)] transition-all hover:bg-primary-glow disabled:opacity-60"
          >
            {sending ? t("c.f.sending") : <>{t("c.f.send")} <Send className="h-4 w-4" /></>}
          </button>
        </form>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-base font-medium text-foreground">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
      />
    </div>
  );
}
