import { useMemo, useState, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { AddButton, ItemControls } from "@/components/admin/AdminControls";
import Section from "@/components/ui/Section";
import { useAuth } from "@/context/AuthContext";
import { usePortfolio } from "@/context/PortfolioContext";
import { useLocalized } from "@/hooks/useLocalized";
import { collectTechs, filterByTech, projectImage } from "@/lib/projects";

// The design's four artwork gradients; a project without a picture gets one by position.
const ART = [
  "bg-[linear-gradient(145deg,#32443a,#1e2722)]",
  "bg-[linear-gradient(145deg,#373d47,#222932)]",
  "bg-[linear-gradient(145deg,#453a34,#28231f)]",
  "bg-[linear-gradient(145deg,#323e3d,#202a29)]",
];

/** Stand-in for a missing picture: a small window with the project's initial, in the design's mock style. */
function Placeholder({ initial }: { initial: string }) {
  return (
    <div data-testid="project-placeholder" className="h-[72%] w-[72%] overflow-hidden rounded-[5px] border border-[#85948945] bg-[#111512] shadow-[0_18px_35px_#0005]" aria-hidden="true">
      <div className="flex h-[22px] items-center gap-1 border-b border-[#303a33] px-2">
        <i className="size-[5px] rounded-full bg-[#66776b]" />
        <i className="size-[5px] rounded-full bg-[#66776b]" />
        <i className="size-[5px] rounded-full bg-[#66776b]" />
      </div>
      <div className="grid h-[calc(100%-22px)] place-items-center font-display text-[clamp(3rem,7vw,5rem)] text-[#a9d7b7]">{initial}</div>
    </div>
  );
}

/** Each project is a bordered card in a two-column grid: artwork on top, then title, story and links. */
export default function Projects() {
  const { t } = useTranslation();
  const { pick } = useLocalized();
  const { isAdmin } = useAuth();
  const { data } = usePortfolio();
  const [filter, setFilter] = useState<string | null>(null);

  const techs = useMemo(() => collectTechs(data.projects), [data.projects]);
  const visible = filterByTech(data.projects, filter);

  // Visitors never see an empty section; the admin sees it so they can add the first project.
  if (data.projects.length === 0 && !isAdmin) return null;

  const chip = (on: boolean) => `tag cursor-pointer transition-colors ${on ? "!border-accent !bg-accent !text-on-accent" : "hover:!border-accent hover:!text-accent"}`;

  return (
    <Section id="projects" title={t("projects.title")} eyebrow={t("projects.eyebrow")} action={<AddButton kind="project" />}>
      {data.projects.length === 0 && <p className="text-muted">{t("projects.empty")}</p>}

      {techs.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label={t("projects.filter")} data-reveal>
          <button type="button" aria-pressed={filter === null} className={chip(filter === null)} onClick={() => setFilter(null)}>
            {t("projects.all")}
          </button>
          {techs.map((tech) => (
            <button key={tech} type="button" aria-pressed={filter === tech} className={chip(filter === tech)} onClick={() => setFilter(filter === tech ? null : tech)}>
              {tech}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-[18px] md:grid-cols-2 max-md:gap-3.5">
        {visible.map((p, i) => {
          const image = projectImage(p);
          const art = (
            <>
              {p.techs[0] && <span className="mono absolute start-3 top-3 border border-white/10 bg-[#111815bd] px-2 py-1.5 text-[#c6cec8]">{p.techs[0]}</span>}
              {image ? (
                <img src={image} alt="" loading="lazy" decoding="async" className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
              ) : (
                <Placeholder initial={pick(p, "title").charAt(0)} />
              )}
            </>
          );
          const artClass = `relative grid h-[230px] place-items-center overflow-hidden bg-[#222a25] max-md:h-[210px] ${image ? "" : ART[i % ART.length]}`;
          return (
            <article key={p.id} className="group border border-line bg-bg2 p-[9px] transition-[border-color,transform] duration-200 hover:-translate-y-[3px] hover:border-[#698776]" data-reveal style={{ "--i": i % 2 } as CSSProperties}>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noreferrer" className={artClass} tabIndex={-1} aria-hidden="true">
                  {art}
                </a>
              ) : (
                <div className={artClass}>{art}</div>
              )}
              <div className="flex items-center justify-between gap-3 px-1.5 pt-3.5 pb-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-display text-base font-medium tracking-[-0.04em]">{pick(p, "title")}</h3>
                  <ItemControls kind="project" item={p} />
                </div>
                <span className="mono text-accent">{String(i + 1).padStart(2, "0")}</span>
              </div>
              {pick(p, "desc") && <p className="mx-1.5 mb-2 text-sm leading-relaxed text-muted">{pick(p, "desc")}</p>}
              {p.techs.length > 0 && <p className="mono mx-1.5 mb-2 text-soft">{p.techs.join(" · ")}</p>}
              {(p.url || p.repo) && (
                <div className="mono mx-1.5 mb-1.5 flex gap-5 text-accent">
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noreferrer" className="arrow-out py-1 hover:text-accent-hover">
                      {t("projects.live")}
                    </a>
                  )}
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="arrow-out py-1 hover:text-accent-hover">
                      {t("projects.code")}
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
