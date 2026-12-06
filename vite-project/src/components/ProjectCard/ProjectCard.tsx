import { useId, useState } from "react";
import "./ProjectCard.css";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectCardProps {
  title: string;
  description: string;
  details: string[];
  technologies: string[];
  competencies: string[];
  images: ProjectImage[];
  category: string;
  icon: string;
  year?: string;
  link?: string;
  variant?: "personal" | "workshop";
}

export default function ProjectCard({
  title,
  description,
  details,
  technologies,
  competencies,
  images,
  category,
  icon,
  year,
  link,
  variant = "personal",
}: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = useId();

  return (
    <article className={`expandable-project-card expandable-project-card--${variant}`}>
      <button
        className="expandable-project-card__trigger"
        type="button"
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        <span className="expandable-project-card__icon" aria-hidden="true">
          {icon}
        </span>
        <span className="expandable-project-card__heading">
          <span className="expandable-project-card__title">{title}</span>
          {year && <span className="expandable-project-card__year">{year}</span>}
        </span>
        <span className="expandable-project-card__technologies">
          {technologies.map((technology) => (
            <span className="expandable-project-card__tag" key={technology}>
              {technology}
            </span>
          ))}
        </span>
        <span className="expandable-project-card__footer">
          <span className="expandable-project-card__category">{category}</span>
          <span className="expandable-project-card__action">
            {isExpanded ? "Masquer les détails" : "Voir les détails"}
            <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
          </span>
        </span>
      </button>

      {isExpanded && (
        <div className="expandable-project-card__details" id={detailsId}>
          <section className="expandable-project-card__section">
            <h3>Images du projet</h3>
            <div className="expandable-project-card__gallery">
              {images.length > 0 ? (
                images.map((image) => (
                  <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
                ))
              ) : (
                <div className="expandable-project-card__image-placeholder">
                  Images du projet à ajouter
                </div>
              )}
            </div>
          </section>

          <section className="expandable-project-card__section">
            <h3>Informations du projet</h3>
            <p>{description}</p>
            {details.length > 0 && (
              <ul>
                {details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="expandable-project-card__section">
            <h3>Compétences mobilisées</h3>
            <div className="expandable-project-card__skills">
              {competencies.map((competency) => (
                <span className="expandable-project-card__tag" key={competency}>
                  {competency}
                </span>
              ))}
            </div>
          </section>

          {link && (
            <a
              className="expandable-project-card__link"
              href={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Voir le projet <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
