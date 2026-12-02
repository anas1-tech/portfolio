import { useTranslation } from "react-i18next";
import { usePortfolio } from "@/context/PortfolioContext";
import { useLocalized } from "@/hooks/useLocalized";

/** The hairline strip under the hero: where I study, where I am, and a nudge to scroll. */
export default function MetaStrip() {
  const { t } = useTranslation();
  const { pick } = useLocalized();
  const { data } = usePortfolio();
  const study = data.experiences.find((e) => e.type === "edu");

  return (
    <div className="container-x mono grid grid-cols-2 gap-2 border-y border-line py-4 text-[11px] tracking-[0.08em] text-soft uppercase md:grid-cols-3">
      <span>{study ? pick(study, "place") : ""}</span>
      <span className="text-end md:text-center">{pick(data.settings, "address")}</span>
      <span className="hidden text-end md:block">{t("hero.scroll")}</span>
    </div>
  );
}
