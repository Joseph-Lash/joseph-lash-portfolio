import type { ReactNode } from "react";
import { CurtainLink } from "./CurtainLink";

type PageShellProps = {
  children: ReactNode;
  theme: "about" | "experience" | "projects";
};

export function PageShell({ children, theme }: PageShellProps) {
  return (
    <main className={`feature-page feature-page--${theme}`}>
      <header className="feature-nav">
        <CurtainLink href="/" ariaLabel="Back to home">← Back to home</CurtainLink>
      </header>
      {children}
      <section className="destination-return" aria-label="Return to homepage">
        <CurtainLink href="/" ariaLabel="Back to home">← Back to home</CurtainLink>
      </section>
      <footer className="destination-footer">
        <p>© 2026 · All photos taken by Joseph Lash</p>
      </footer>
    </main>
  );
}
