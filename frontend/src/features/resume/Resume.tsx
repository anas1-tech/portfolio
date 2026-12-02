import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { AddButton, ItemControls } from "@/components/admin/AdminControls";
import Section from "@/components/ui/Section";
import { usePortfolio } from "@/context/PortfolioContext";
import { useLocalized } from "@/hooks/useLocalized";
import type { Experience } from "@/types/api";

/** One group (work or education): a monospace label, then a bordered card of dated rows. */
function Group({ title, items }: { title: string; items: Experience[] }) {
  const { pick } = useLocalized();
  if (items.length === 0) return null;
  return (
    <div data-reveal>
      <h3 className="mono mb-3 text-accent uppercase">{title}</h3>
      <ol className="panel divide-y divide-line">
        {items.map((e, i) => (
          <li key={e.id} className="grid gap-1 p-5 sm:grid-cols-[11rem_1fr] sm:gap-8 md:p-6" style={{ "--i": i + 1 } as CSSProperties}>
            <p className="mono pt-1 text-accent tabular-nums">{pick(e, "date")}</p>
            <div>
              <div className="flex items-start gap-3">
                <h4 className="font-display text-[clamp(1.1875rem,2vw,1.5rem)] leading-snug font-medium">{pick(e, "title")}</h4>
                <ItemControls kind="experience" item={e} />
              </div>
              {pick(e, "place") && <p className="mt-1 text-muted">{pick(e, "place")}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Resume() {
  const { t } = useTranslation();
  const { data } = usePortfolio();
  const of = (type: Experience["type"]) => data.experiences.filter((e) => e.type === type);

  return (
    <Section id="resume" title={t("resume.title")} eyebrow={t("resume.eyebrow")} action={<AddButton kind="experience" />}>
      <div className="grid gap-8">
        <Group title={t("resume.experience")} items={of("exp")} />
        <Group title={t("resume.education")} items={of("edu")} />
      </div>
    </Section>
  );
}
