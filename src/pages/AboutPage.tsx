import { PageShell } from "../components/PageShell";
import { skills } from "../data/portfolio";

export default function AboutPage() {
  return (
    <PageShell theme="about">
      <section className="about-cinema-hero">
        <img
          src="/images/parallax/hollywood.jpg"
          alt="The Hollywood sign beneath a purple sunset"
          className="fill-image"
          fetchPriority="high"
        />
        <div className="about-scene-shade" aria-hidden="true" />
        <header className="about-cinema-title">
          <h1>Joseph Lash</h1>
          <p>Software Developer · Rochester, Minnesota</p>
        </header>
      </section>

      <section className="about-bio-scene">
        <img
          src="/images/parallax/telescope-sign.jpg"
          alt="Illuminated sign pointing toward the Griffith Observatory telescopes"
          className="fill-image"
        />
        <div className="about-scene-shade" aria-hidden="true" />
        <article className="about-bio-card">
          <p className="about-scene-label">About</p>
          <p className="about-bio-copy">
            Hey there, I&apos;m Joseph (Joey) Lash! I just recently graduated from Liberty University with a degree in Computer Science, and I am looking forward to making a positive impact wherever I end up. Throughout college, I played on my University’s club tennis team, and since then, continue to play tennis and pickleball. I also love movies and photography, so I decided to make a themed portfolio that includes some of my favorite photos. You can also find my photography Instagram linked on this page.
          </p>
        </article>
      </section>

      <section className="about-resume-scene">
        <img
          src="/images/parallax/griffith-night.jpg"
          alt="The illuminated entrance of Griffith Observatory at night"
          className="fill-image"
        />
        <div className="about-scene-shade" aria-hidden="true" />
        <div className="about-resume-panels">
          <article className="about-resume-panel">
            <p className="about-scene-label">Education</p>
            <h2>Liberty University</h2>
            <p>B.S. in Computer Science, Software Engineering</p>
            <p>Magna Cum Laude · Competitive Programming Club · USTA Club Tennis</p>
            <div className="about-education-meta">
              <span>Lynchburg, VA</span>
              <span>August 2022 - May 2026</span>
              <span>GPA: 3.71</span>
            </div>
          </article>

          <article className="about-resume-panel">
            <p className="about-scene-label">Technical Skills</p>
            <dl>
              {skills.map((skill) => (
                <div key={skill.label}>
                  <dt>{skill.label}</dt>
                  <dd>{skill.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </section>

      <section className="about-photo-outro">
        <img
          src="/images/parallax/los-angeles.jpg"
          alt="Los Angeles skyline at blue hour"
          className="fill-image"
        />
        <div className="about-scene-shade" aria-hidden="true" />
        <div className="about-connect-panel">
          <header className="about-connect__heading">
            <p className="about-scene-label">Contact</p>
            <h2>Connect With Me</h2>
            <p>Reach out to me on any of these platforms.</p>
          </header>
          <nav className="about-connect__grid" aria-label="Contact and social platforms">
            <a className="about-connect-card" href="https://linkedin.com/in/joeylash" target="_blank" rel="noopener noreferrer">
              <span className="about-connect-card__mark about-connect-card__mark--linkedin" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45Z" /></svg>
              </span>
              <span><strong>LinkedIn</strong><small>Joseph Lash</small></span>
            </a>
            <a className="about-connect-card" href="mailto:lashsjoseph@gmail.com" target="_blank" rel="noopener noreferrer">
              <span className="about-connect-card__mark" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" /></svg>
              </span>
              <span><strong>Email</strong><small>lashsjoseph@gmail.com</small></span>
            </a>
            <a className="about-connect-card" href="https://github.com/Joseph-Lash" target="_blank" rel="noopener noreferrer">
              <span className="about-connect-card__mark" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" /></svg>
              </span>
              <span><strong>GitHub</strong><small>Joseph-Lash</small></span>
            </a>
            <a className="about-connect-card" href="https://www.instagram.com/joeylashfilms/" target="_blank" rel="noopener noreferrer">
              <span className="about-connect-card__mark" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.67 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.25-.15-4.77-1.69-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.63 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.69 21.3.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" /></svg>
              </span>
              <span><strong>Photography</strong><small>@joeylashfilms</small></span>
            </a>
          </nav>
        </div>
      </section>
    </PageShell>
  );
}
