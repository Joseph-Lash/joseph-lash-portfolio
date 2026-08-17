import { PageShell } from "../components/PageShell";
import { projects } from "../data/portfolio";

export default function ProjectsPage() {
  return (
    <PageShell theme="projects">
      <section className="projects-hero">
        <img
          src="/images/parallax/projects-hero.jpg"
          alt="The Milky Way above a dark horizon"
          fetchPriority="high"
          className="projects-hero__image fill-image"
        />
        <div className="projects-hero__shade" aria-hidden="true" />
        <h1>PROJECTS</h1>
      </section>
      <section aria-label="Selected projects">
        {projects.map((project) => (
          <article className="project-entry" key={project.title}>
            <div className="project-entry__visual">
              <img
                src={project.image}
                alt={project.alt}
                loading="eager"
                className="project-entry__image fill-image"
              />
              {project.screenshot && project.screenshotAlt && (
                <figure className="project-browser-frame">
                  <div className="project-browser-bar" aria-hidden="true">
                    <span /><span /><span />
                  </div>
                  <img
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    loading="eager"
                  />
                </figure>
              )}
              {project.screenshots && (
                <div className="project-phone-stack" aria-label="Missions app screens">
                  {project.screenshots.map((screenshot) => (
                    <figure className="project-phone-shot" key={screenshot.src}>
                      <img
                        src={screenshot.src}
                        alt={screenshot.alt}
                        loading="eager"
                      />
                    </figure>
                  ))}
                </div>
              )}
            </div>
            <div className="project-entry__copy">
              {project.date && <p className="project-date">{project.date}</p>}
              <h2>{project.title}</h2>
              <p className="project-type">{project.type}</p>
              {project.status && <p className="project-status">{project.status}</p>}
              <p className="project-copy">{project.description}</p>
              {project.href && (
                <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.linkLabel} ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}
