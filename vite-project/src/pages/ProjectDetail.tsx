import { Link, useParams } from "react-router-dom";
import "./ProjectDetail.css";

interface DetailProject {
  id: string;
  title: string;
  description: string;
  details: string[];
  technologies: string[];
  competencies: string[];
  participantCount: number;
  referentialPoints: string[];
  images: { src: string; alt: string }[];
  contentBlocks?: Array<
    | { type: "text"; text: string }
    | { type: "image"; src: string; alt: string }
  >;
  category: string;
  icon: string;
  year?: string;
  link?: string;
}

interface ProjectDetailProps {
  projects: DetailProject[];
  backTo: string;
  backLabel: string;
}

export default function ProjectDetail({
  projects,
  backTo,
  backLabel,
}: ProjectDetailProps) {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);
  const visibleImages = project?.images.filter(
    (image) => !image.src.includes("placeholder.jpg"),
  ) ?? [];

  if (!project) {
    return (
      <section className="project-detail-page">
        <p className="section-label">PROJET INCONNU</p>
        <h1>Ce projet n’existe pas.</h1>
        <Link className="button-link" to={backTo}>{backLabel}</Link>
      </section>
    );
  }

  return (
    <section className="project-detail-page">
      <Link className="project-detail-back" to={backTo}>← {backLabel}</Link>

      <header className="project-detail-header">
        <div className="project-detail-icon" aria-hidden="true">{project.icon}</div>
        <div>
          <p className="section-label">{project.category}{project.year ? ` · ${project.year}` : ""}</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </div>
      </header>

      <div className="project-detail-indicators">
        <article>
          <span aria-hidden="true">{"<>"} </span>
          <div><small>Langage</small><strong>{project.technologies[0] ?? "À compléter"}</strong></div>
        </article>
        <article>
          <span aria-hidden="true">◉</span>
          <div><small>Concept</small><strong>{project.category}</strong></div>
        </article>
        <article>
          <span aria-hidden="true">👥</span>
          <div><small>Participants</small><strong>{project.participantCount}</strong></div>
        </article>
      </div>

      <div className="project-detail-layout">
        <main>
          <section className="project-detail-section">
            <h2>Présentation</h2>
            {project.details.map((detail) => <p key={detail}>{detail}</p>)}
          </section>

          <section className="project-detail-section">
            <h2>Technologies</h2>
            <div className="project-detail-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </section>

          {(project.contentBlocks?.length ?? visibleImages.length) > 0 && (
            <section className="project-detail-section">
              <h2>Illustrations</h2>
              {project.contentBlocks ? (
                <div className="project-detail-gallery project-detail-gallery--blocks">
                  {project.contentBlocks.map((block, index) =>
                    block.type === "text" ? (
                      <p className="project-detail-comment" key={`text-${index}`}>
                        {block.text}
                      </p>
                    ) : (
                      <img
                        className="project-detail-block-image"
                        key={`image-${block.src}-${index}`}
                        src={block.src}
                        alt={block.alt}
                        loading="lazy"
                      />
                    ),
                  )}
                </div>
              ) : (
                <div className="project-detail-gallery">
                  {visibleImages.map((image) => (
                    <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
                  ))}
                </div>
              )}
            </section>
          )}
        </main>

        <aside>
          <section className="project-detail-section">
            <h2>Référentiel BTS SIO</h2>
            {project.referentialPoints[0] === "À compléter" ? (
              <p className="project-detail-placeholder">Points du référentiel à préciser.</p>
            ) : (
              <ul>
                {project.referentialPoints.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
          </section>
          <section className="project-detail-section">
            <h2>Compétences mobilisées</h2>
            <div className="project-detail-tags">
              {project.competencies.map((competency) => (
                <span key={competency}>{competency}</span>
              ))}
            </div>
          </section>
          {project.link && (
            <a className="button-link" href={project.link} target="_blank" rel="noopener noreferrer">
              Consulter le projet ↗
            </a>
          )}
        </aside>
      </div>
    </section>
  );
}
