import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  /** Small monospace label above the title; the section number comes from CSS. */
  eyebrow?: string;
  /** Next to the title, e.g. the admin "Add" button. */
  action?: ReactNode;
  /** Extra classes for the full-width <section>, e.g. a tinted band. */
  className?: string;
  children: ReactNode;
}

export default function Section({ id, title, eyebrow, action, className = "", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 md:py-20 ${className}`}>
      <div className="container-x">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4" data-reveal>
          <div>
            {eyebrow && <div className="eyebrow">{eyebrow}</div>}
            <h2 id={`${id}-title`} className="h-section mt-2.5">
              {title}
            </h2>
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}
