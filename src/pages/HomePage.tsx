import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CurtainLink } from "../components/CurtainLink";
import { portfolioSections, type PortfolioSection } from "../data/portfolio";
import "./home.css";

const defaultFeature = portfolioSections[0];

function StreamingNav({ scrolled }: { scrolled: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className={`streaming-nav${scrolled ? " streaming-nav--scrolled" : ""}${menuOpen ? " streaming-nav--menu-open" : ""}`}>
      <Link className="streaming-nav__brand" to="/" onClick={() => setMenuOpen(false)}>Joseph Lash</Link>
      <nav className={`streaming-nav__links${menuOpen ? " streaming-nav__links--open" : ""}`} aria-label="Main navigation">
        {portfolioSections.map((section) => (
          <CurtainLink key={section.id} href={section.href} className={section.id === "home" ? "streaming-nav__link streaming-nav__link--current" : "streaming-nav__link"}>
            {section.id === "home" ? "Home" : section.title}
          </CurtainLink>
        ))}
      </nav>
      <span className="streaming-nav__label">Portfolio updated as of December 4th, 2026</span>
      <button className="streaming-nav__menu" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
        <span /><span /><span />
      </button>
    </header>
  );
}

function HeroFeature({ section, infoOpen, onInfoToggle }: { section: PortfolioSection; infoOpen: boolean; onInfoToggle: () => void }) {
  return (
    <section className="streaming-hero" data-feature={section.id} aria-label="Featured portfolio section">
      <div className="streaming-hero__images" aria-hidden="true">
        {portfolioSections.map((item) => (
          <div key={item.id} className={`streaming-hero__image${section.id === item.id ? " streaming-hero__image--active" : ""}`} style={{ backgroundImage: `url(${item.image})`, backgroundPosition: item.imagePosition }} />
        ))}
      </div>
      <div className="streaming-hero__shade" aria-hidden="true" />
      <div className="streaming-hero__content">
        <h1 key={section.id}>{section.title}</h1>
        <p className="streaming-hero__description">{infoOpen ? section.description : section.metadata}</p>
        <div className="streaming-hero__actions">
          <CurtainLink href={section.href} className="streaming-hero__button streaming-hero__button--primary">
            <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16"><path d="M3 1.5v13L13 8z" fill="currentColor" /></svg>
            {section.id === "home" ? "Play Home" : `Play ${section.title}`}
          </CurtainLink>
          <button className="streaming-hero__button streaming-hero__button--secondary" type="button" aria-pressed={infoOpen} onClick={onInfoToggle}><span aria-hidden="true">ⓘ</span> {infoOpen ? "Less Info" : "More Info"}</button>
        </div>
      </div>
    </section>
  );
}

function MediaCard({ section, active, onPreview }: { section: PortfolioSection; active: boolean; onPreview: (id: PortfolioSection["id"]) => void }) {
  return (
    <button type="button" className={`media-card${active ? " media-card--active" : ""}`} aria-label={`Preview ${section.id === "home" ? "Home" : section.title}`} aria-pressed={active} onClick={() => onPreview(section.id)}>
      <span className="media-card__inner">
        <img src={section.poster} alt={section.posterAlt} loading="lazy" />
      </span>
      <span className="media-card__caption">{section.metadata}</span>
    </button>
  );
}

function MediaRow({ title, items, activeId, onPreview }: { title: string; items: PortfolioSection[]; activeId: PortfolioSection["id"]; onPreview: (id: PortfolioSection["id"]) => void }) {
  return (
    <section className="media-row" id="explore" aria-labelledby="explore-title">
      <div className="media-row__heading"><h2 id="explore-title">{title}</h2></div>
      <div className="media-row__scroller">{items.map((section) => <MediaCard key={section.id} section={section} active={activeId === section.id} onPreview={onPreview} />)}</div>
    </section>
  );
}

export default function HomePage() {
  const [activeId, setActiveId] = useState<PortfolioSection["id"]>(defaultFeature.id);
  const [infoOpen, setInfoOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [displayFontsReady, setDisplayFontsReady] = useState(false);
  useEffect(() => {
    if (!document.fonts) {
      setDisplayFontsReady(true);
      return;
    }
    let active = true;
    Promise.allSettled([
      '400 100px "Bebas Neue"',
      '700 100px "Yasashii Bold"',
      '400 100px "GFS Didot"',
      '400 100px "Italiana"',
    ].map((font) => document.fonts.load(font))).then(() => {
      if (active) setDisplayFontsReady(true);
    });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const activeSection = portfolioSections.find((section) => section.id === activeId) ?? defaultFeature;
  const previewSection = (id: PortfolioSection["id"]) => {
    setActiveId(id);
    setInfoOpen(false);
  };
  return (
    <main className={`streaming-home${displayFontsReady ? " streaming-home--fonts-ready" : ""}`}>
      <StreamingNav scrolled={scrolled} />
      <HeroFeature section={activeSection} infoOpen={infoOpen} onInfoToggle={() => setInfoOpen((open) => !open)} />
      <MediaRow title="Top Picks for You" items={portfolioSections} activeId={activeId} onPreview={previewSection} />
      <footer className="streaming-home__footer">© 2026 · All photos taken by Joseph Lash</footer>
    </main>
  );
}
