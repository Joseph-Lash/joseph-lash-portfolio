import { PageShell } from "../components/PageShell";
import { experience } from "../data/portfolio";

const chapterImages = [
  {
    src: "/images/experience/grand-canal-wide.jpg",
    alt: "The Grand Canal lined with warm Venetian buildings",
    position: "center 58%",
  },
  {
    src: "/images/experience/venice-lagoon.jpg",
    alt: "San Giorgio Maggiore across the Venetian Lagoon",
    position: "center 55%",
  },
  {
    src: "/images/experience/san-giorgio.jpg",
    alt: "San Giorgio Maggiore beneath a peach-colored sky",
    position: "center 62%",
  },
];

export default function ExperiencePage() {
  return (
    <PageShell theme="experience">
      <section className="italy-hero">
        <img
          src="/images/experience/venice-rooftops.jpg"
          alt="A panoramic view across the terracotta rooftops of Venice"
          fetchPriority="high"
          className="italy-hero__image fill-image"
        />
        <div className="italy-hero__wash" aria-hidden="true" />
        <header className="italy-masthead">
          <h1>Experience</h1>
        </header>
      </section>
      <section className="italy-experience" aria-label="Work experience">
        {experience.map((entry, index) => (
          <section className="italy-chapter" key={entry.company}>
            <img
              src={chapterImages[index].src}
              alt={chapterImages[index].alt}
              className="italy-chapter__image fill-image"
              style={{ objectPosition: chapterImages[index].position }}
            />
            <div className="italy-chapter__wash" aria-hidden="true" />
            <article className="italy-work-card">
              <header>
                <div>
                  <h2>{entry.company}</h2>
                  {entry.qualifier && <p className="entry-qualifier">{entry.qualifier}</p>}
                  <p className="entry-role">{entry.role}</p>
                </div>
                <div className="italy-work-card__meta">
                  <p>{entry.location}</p>
                  <p>{entry.dates}</p>
                </div>
              </header>
              <ul>
                {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </article>
          </section>
        ))}
      </section>
    </PageShell>
  );
}
