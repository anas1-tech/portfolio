import { useTranslation } from "react-i18next";
import SocialLinks from "@/components/ui/SocialLinks";
import { useAuth } from "@/context/AuthContext";
import { usePortfolio } from "@/context/PortfolioContext";
import { useLocalized } from "@/hooks/useLocalized";

/** Name and year on one side, links on the other. The quiet admin sign-in lives here, out of the nav. */
export default function Footer({ onLogin }: { onLogin: () => void }) {
  const { t } = useTranslation();
  const { pick } = useLocalized();
  const { isAdmin } = useAuth();
  const { settings } = usePortfolio().data;
  const name = pick(settings, "hero_title");

  return (
    <footer className="container-x mono flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-4 pb-8 text-soft">
      <span>
        © {new Date().getFullYear()} {name}
      </span>
      <SocialLinks settings={settings} className="!gap-y-0" />
      <div className="flex gap-5">
        <a href="#hero" className="py-1.5 transition-colors hover:text-accent">
          {t("footer.top")} ↑
        </a>
        {!isAdmin && (
          <button type="button" onClick={onLogin} className="py-1.5 transition-colors hover:text-accent">
            {t("auth.login")}
          </button>
        )}
      </div>
    </footer>
  );
}
