import projects from "../data/projects";
import MemoryHeading from "./MemoryHeading";

function Lab() {
  return (
    <div className="lab">
      <MemoryHeading sequence="002" title="Software Engineering Projects" />

      <p>
        A collection of applications, systems and digital solutions built by
        VEYRA.
      </p>
      <div className="projects-grid">
        {projects.map((project) => (
          <article
            key={project.id}
            className={`project-card ${project.featured ? "featured-project" : ""}`}
          >
            <div className="frost-mist" aria-hidden="true" />
            {project.featured && (
              <span className="featured-label">FLAGSHIP PROJECT</span>
            )}
            <h3>{project.name}</h3>
            <span className="project-status">{project.status}</span>
            <p>{project.category}</p>
            <p className="project-description">{project.description}</p>
            {project.image && (
              <figure className="project-evidence">
                <a
                  href={project.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-image-link"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-image"
                    loading="lazy"
                  />

                  <span className="inspect-label">✦ Inspect Artefact</span>
                </a>

                {project.imageCaption && (
                  <figcaption className="image-caption">
                    {project.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}
            <div className="technology-stack">
              {project.technologies.map((technology) => (
                <span key={technology} className="technology-tag">
                  {technology}
                </span>
              ))}
            </div>
            <ul className="project-features">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            {project.github && (
              <a
                href={project.github}
                className="github-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Github
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default Lab;
