import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { AddButton, ItemControls } from "@/components/admin/AdminControls";
import Section from "@/components/ui/Section";
import { usePortfolio } from "@/context/PortfolioContext";
import { useLocalized } from "@/hooks/useLocalized";

/** The design's tinted "stack" band: skills as hairline tags, the courses as a dated list beside them. */
export default function Skills() {
  const { t } = useTranslation();
  const { pick } = useLocalized();
  const { data } = usePortfolio();

  return (
    <Section id="skills" title={t("skills.title")} eyebrow={t("skills.eyebrow")} action={<AddButton kind="skill" />} className="border-y border-line bg-bg2 !py-14 md:!py-16">
      <div className="grid items-start gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-[6vw]">
        <ul className="flex flex-wrap gap-2">
          {data.skills.map((s, i) => (
            <li
              key={s.id}
              className={`tag !text-[0.8125rem] ${i % 3 === 0 ? "!border-[#627b68] !text-accent" : ""}`}
              data-reveal
              style={{ "--i": i } as CSSProperties}
            >
              {pick(s, "name")}
              <ItemControls kind="skill" item={s} />
            </li>
          ))}
        </ul>

        <div id="courses" data-reveal style={{ "--i": 2 } as CSSProperties}>
          <div className="mb-3 flex items-center justify-between gap-4">
            <h3 className="mono text-accent uppercase">{t("courses.title")}</h3>
            <AddButton kind="course" />
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {data.courses.map((c) => (
              <li key={c.id} className="flex items-start justify-between gap-6 py-3.5">
                <span className="leading-snug">{pick(c, "name")}</span>
                <span className="mono flex shrink-0 items-center gap-2 pt-0.5 text-soft tabular-nums">
                  {pick(c, "date")}
                  <ItemControls kind="course" item={c} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
