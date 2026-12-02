import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import AccentTail from "@/components/ui/AccentTail";
import { usePortfolio } from "@/context/PortfolioContext";
import { useLocalized } from "@/hooks/useLocalized";
import { useMakkahTime } from "@/hooks/useMakkahTime";
import ContactForm from "./ContactForm";

/** The closing block: a big invitation, the direct email, and the message form. */
export default function Contact() {
  const { t } = useTranslation();
  const { lang } = useLocalized();
  const { settings } = usePortfolio().data;
  const time = useMakkahTime(lang);

  return (
    <section id="contact" aria-labelledby="contact-title" className="container-x mt-8 border-t border-line pt-[70px] pb-16 max-md:pt-14">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-[6vw]">
        <div className="flex flex-col gap-6">
          <div data-reveal>
            <div className="eyebrow">{t("contact.eyebrow")}</div>
            <h2 id="contact-title" className="mt-3 text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.9]">
              <AccentTail text={t("contact.title")} />
            </h2>
          </div>
          <p className="max-w-[34ch] text-[0.9375rem] leading-[1.8] text-muted" data-reveal style={{ "--i": 1 } as CSSProperties}>
            {t("contact.text")}
          </p>
          <p className="mono text-soft" aria-live="off" data-reveal style={{ "--i": 2 } as CSSProperties}>
            {t("contact.localTime", { time })}
          </p>
          {settings.email && (
            <a
              href={`mailto:${settings.email}`}
              dir="ltr"
              className="mono arrow-out w-fit max-w-full self-start border-b border-accent pb-2.5 break-all text-fg transition-colors hover:text-accent"
              data-reveal
              style={{ "--i": 3 } as CSSProperties}
            >
              {settings.email}
            </a>
          )}
        </div>
        <div data-reveal style={{ "--i": 2 } as CSSProperties}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
