import type { CSSProperties, ReactNode } from "react";
import { useTranslation } from "react-i18next";
import AccentTail from "@/components/ui/AccentTail";
import { usePortfolio } from "@/context/PortfolioContext";
import { useLocalized } from "@/hooks/useLocalized";

export default function About() {
  const { t } = useTranslation();
  const { pick } = useLocalized();
  const { data } = usePortfolio();
  const study = data.experiences.find((e) => e.type === "edu");

  // Quick facts, all read from the editable content so the admin never has to touch code.
  const facts = [
    study && { label: t("about.studying"), value: pick(study, "title"), note: pick(study, "place") },
    pick(data.settings, "address") && { label: t("about.based"), value: pick(data.settings, "address") },
    data.settings.email && {
      label: t("about.reach"),
      value: (
        <a href={`mailto:${data.settings.email}`} dir="ltr" className="link-grow break-all">
          {data.settings.email}
        </a>
      ),
    },
  ].filter(Boolean) as { label: string; value: ReactNode; note?: string }[];

  return (
    <section id="about" aria-labelledby="about-title" className="container-x grid gap-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-[8vw] md:py-20">
      <div data-reveal>
        <div className="eyebrow">{t("about.eyebrow")}</div>
        <h2 id="about-title" className="mt-2.5 text-[clamp(2.25rem,5vw,3.4rem)] leading-[0.95]">
          <AccentTail text={t("about.title")} />
        </h2>
      </div>
      <div className="max-w-[600px]" data-reveal style={{ "--i": 1 } as CSSProperties}>
        <p className="mb-6 text-[0.9375rem] leading-[1.9] text-muted">{pick(data.settings, "about_text")}</p>
        {facts.length > 0 && (
          <dl className="grid border-t border-line">
            {facts.map((f) => (
              <div key={f.label} className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[7rem_1fr]">
                <dt className="mono text-soft">{f.label}</dt>
                <dd>
                  <span className="font-medium">{f.value}</span>
                  {f.note && <span className="block text-sm text-muted">{f.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
