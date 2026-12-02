import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/context/AuthContext";
import { usePortfolio } from "@/context/PortfolioContext";
import { useTheme } from "@/context/ThemeContext";
import { useLocalized } from "@/hooks/useLocalized";
import { useScrollSpy } from "@/hooks/useScrollSpy";

export const SECTIONS = ["hero", "about", "resume", "skills", "projects", "contact"] as const;

const SunIcon = () => (
  <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
  </svg>
);
const MoonIcon = () => (
  <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden="true">
    <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
  </svg>
);

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { lang, pick } = useLocalized();
  const { theme, toggle: toggleTheme } = useTheme();
  const { isAdmin } = useAuth();
  const { data } = usePortfolio();
  const active = useScrollSpy(SECTIONS);
  const [open, setOpen] = useState(false);

  // The projects link only appears once there is something to show (or for the admin, to add some).
  // Contact is the call-to-action button, so it is not repeated in the link list.
  const links = SECTIONS.filter((id) => id !== "hero" && id !== "contact" && (id !== "projects" || isAdmin || data.projects.length > 0));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleLang = () => void i18n.changeLanguage(lang === "ar" ? "en" : "ar");
  const iconBtn = "grid size-11 place-items-center rounded transition-colors hover:text-accent";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <nav className="container-x flex h-[78px] items-center justify-between gap-6 max-md:h-[66px]" aria-label={t("nav.menu")}>
        <a href="#hero" className="brand font-display text-[15px] font-semibold tracking-[-0.05em] whitespace-nowrap">
          {pick(data.settings, "hero_title")}
          <span className="text-accent">.</span>
        </a>

        <ul className="mono hidden items-center gap-7 text-muted md:flex">
          {links.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`block py-2 transition-colors hover:text-accent ${active === id ? "text-accent" : ""}`}
              >
                {t(`nav.${id}`)}
              </a>
            </li>
          ))}
        </ul>

        <div className="mono flex items-center gap-1">
          <button type="button" onClick={toggleLang} lang={lang === "ar" ? "en" : "ar"} className="min-h-11 rounded px-3 text-muted transition-colors hover:text-accent">
            {t("common.switchLang")}
          </button>
          <button type="button" onClick={toggleTheme} aria-label={theme === "dark" ? t("common.toLight") : t("common.toDark")} className={`${iconBtn} text-muted`}>
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href="#contact"
            className="arrow-out ms-2 hidden border border-[#56695b] px-3.5 py-2.5 text-fg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent sm:inline-block"
          >
            {t("nav.contact")}
          </a>
          <button
            type="button"
            className={`${iconBtn} md:hidden`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.close") : t("nav.menu")}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="container-x mono grid border-t border-line pb-3 md:hidden">
          {[...links, "contact" as const].map((id) => (
            <li key={id} className="border-b border-line last:border-0">
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`block py-4 text-base ${active === id ? "text-accent" : "text-fg"}`}
              >
                {t(`nav.${id}`)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
