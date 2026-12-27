import type { ReactNode } from "react";
import { BrandFrame } from "../sections/BrandFrame";

type Props = {
  badge: string;
  title: ReactNode;
  accent: string;
  intro: string;
  children?: ReactNode;
};

/* Shared layout for every inner page: same background, borders and entrance as the home page. */
export function PageShell({ badge, title, accent, intro, children }: Props) {
  return (
    <section className="page hero-section relative isolate overflow-hidden">
      <BrandFrame />
      <div className="page-content">
        <p className="rise page-badge">{badge}</p>
        <h1 className="rise page-title hero-title" style={{ animationDelay: "90ms" }}>
          {title}{" "}
          <span className="hero-accent-wrap">
            <span className="hero-title-accent">{accent}</span>
            <svg className="hero-swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={1} d="M4 19C80 7 190 4 296 11" />
            </svg>
          </span>
        </h1>
        <p className="rise page-intro" style={{ animationDelay: "220ms" }}>{intro}</p>
        <div className="rise" style={{ animationDelay: "340ms" }}>{children}</div>
      </div>
    </section>
  );
}
