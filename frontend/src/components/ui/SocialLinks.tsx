import { useTranslation } from "react-i18next";
import type { SiteSettings } from "@/types/api";

interface SocialLinksProps {
  settings: SiteSettings;
  className?: string;
}

/** Renders only the links that are filled in, so an empty setting never leaves a dead link. */
export default function SocialLinks({ settings, className = "" }: SocialLinksProps) {
  const { t } = useTranslation();
  const links: [string, string][] = [
    [settings.email && `mailto:${settings.email}`, t("contact.emailField")],
    [settings.whatsapp && `https://wa.me/${settings.whatsapp}`, "WhatsApp"],
    [settings.linkedin, "LinkedIn"],
    [settings.github, "GitHub"],
    [settings.twitter, "X"],
    [settings.instagram, "Instagram"],
    [settings.snapchat, "Snapchat"],
  ];

  return (
    <ul className={`mono flex flex-wrap gap-x-5 gap-y-2 ${className}`}>
      {links
        .filter(([href]) => href)
        .map(([href, label]) => (
          <li key={label}>
            <a
              href={href}
              className="arrow-out inline-block py-1.5 transition-colors hover:text-accent"
              {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
            >
              {label}
            </a>
          </li>
        ))}
    </ul>
  );
}
