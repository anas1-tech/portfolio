import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import AccentTail from "@/components/ui/AccentTail";
import { usePortfolio } from "@/context/PortfolioContext";
import { useLocalized } from "@/hooks/useLocalized";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 20h16" />
  </svg>
);

/**
 * The name set large with its last word in the accent colour, a short intro, and the portrait inside the
 * design's ring. The little terminal card is decorative: it only repeats the name and city from the settings.
 */
export default function Hero() {
  const { t } = useTranslation();
  const { lang, pick } = useLocalized();
  const { settings } = usePortfolio().data;
  const name = pick(settings, "hero_title");
  const address = pick(settings, "address");
  const base = import.meta.env.BASE_URL;

  return (
    <section id="hero" className="container-x grid min-h-[550px] items-center gap-x-[6%] gap-y-6 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-16">
      <div className="relative z-[2]">
        <div className="hero-in mono inline-flex items-center gap-2 rounded-full border border-line px-3 py-2 text-muted" style={delay(0)}>
          <i className="size-[7px] rounded-full bg-accent shadow-[0_0_11px] shadow-accent/40" aria-hidden="true" />
          {t("hero.available")}
        </div>

        <h1 className="hero-in mt-6 mb-4 max-w-[620px] text-[clamp(2.875rem,6vw,4.75rem)] leading-[0.98]" style={delay(100)}>
          {/* A non-breaking hyphen keeps "Al-Barnawi" together when the name wraps. */}
          <AccentTail text={name.replaceAll("-", "‑")} />
        </h1>
        <p className="hero-in max-w-[465px] text-[0.9375rem] leading-[1.8] text-muted" style={delay(200)}>
          {pick(settings, "hero_subtitle")}
        </p>

        <div className="hero-in mt-7 flex flex-wrap gap-3" style={delay(300)}>
          <a href={`${base}cv-${lang}.pdf`} download className="btn btn-primary">
            {t("hero.cv")}
            <DownloadIcon />
          </a>
          <a href="#contact" className="btn btn-ghost arrow-out">
            {t("hero.contact")}
          </a>
        </div>
      </div>

      <div className="relative isolate mx-auto h-[390px] w-full max-w-[350px] justify-self-end max-md:mt-2 md:mx-0">
        <span className="mono absolute end-0 top-1 text-soft" aria-hidden="true">
          00 / {t("hero.profile")}
        </span>
        <div className="absolute start-1/2 bottom-[12%] aspect-square w-[78%] -translate-x-1/2 overflow-hidden rounded-full border border-[#72947b66] shadow-[0_0_0_16px_#719c810d,0_0_0_36px_#719c8108] rtl:translate-x-1/2">
          <img
            src={`${base}profile.webp`}
            srcSet={`${base}profile-300.webp 300w, ${base}profile.webp 590w`}
            sizes="(min-width: 768px) 280px, 70vw"
            width={590}
            height={693}
            alt={t("hero.photoAlt", { name })}
            fetchPriority="high"
            decoding="async"
            className="size-full animate-[settle_1.6s_var(--ease-out-expo)_both] object-cover object-[50%_12%]"
          />
        </div>

        <div className="mono absolute start-[-10px] bottom-2 z-[3] w-[220px] rounded-[5px] border border-[#35433a] bg-[#121815] text-[11px] shadow-[0_12px_30px_#0005]" dir="ltr" aria-hidden="true">
          <div className="flex h-[26px] items-center gap-[5px] border-b border-line px-2.5 text-[#7f8d84]">
            <i className="size-1.5 rounded-full bg-[#9e6c66]" />
            <i className="size-1.5 rounded-full bg-[#48574d]" />
            <i className="size-1.5 rounded-full bg-[#48574d]" />
            <span className="ms-1.5">~/portfolio</span>
          </div>
          <div className="px-2.5 py-2.5 leading-[1.8] text-[#c0c9c1]">
            <b className="font-normal text-[#c28a83]">$</b> whoami
            <br />
            <em className="truncate not-italic text-[#a9d7b7]" dir="auto">{name}</em>
            <br />
            <b className="font-normal text-[#c28a83]">$</b> pwd
            <br />
            <em className="truncate not-italic text-[#a9d7b7]" dir="auto">{address}</em>
            <br />
            <b className="font-normal text-[#c28a83]">$</b> build --with-care <span className="inline-block h-2.5 w-[5px] animate-[blink_1s_step-end_infinite] bg-[#a9d7b7] align-middle" />
          </div>
        </div>
      </div>
    </section>
  );
}
