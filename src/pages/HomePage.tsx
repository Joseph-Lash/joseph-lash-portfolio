import { PosterGallery } from "../components/PosterGallery";

export default function HomePage() {
  return (
    <main className="home-stage">
      <div className="film-frame">
        <div className="film-edge film-edge--top" aria-hidden="true" />
        <div className="film-edge film-edge--bottom" aria-hidden="true" />
        <div className="film-frame__content">
          <p className="kicker">Portfolio Updated as of November 11th, 2026</p>
          <div className="home-feature">
            <header className="identity-block">
              <h1>JOSEPH LASH</h1>
              <p className="role">Software Developer</p>
            </header>
            <PosterGallery />
          </div>
          <footer className="home-copyright">
            © 2026 · All photos taken by Joseph Lash
          </footer>
        </div>
      </div>
    </main>
  );
}
