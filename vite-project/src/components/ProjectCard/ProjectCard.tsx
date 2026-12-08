import { Link } from "react-router-dom";
import "./ProjectCard.css";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectCardProps {
  slug?: string;
  detailPath?: string;
  title: string;
  description: string;
  details: string[];
  technologies: string[];
  competencies: string[];
  participantCount?: number;
  referentialPoints?: string[];
  images: ProjectImage[];
  category: string;
  icon: string;
  year?: string;
  link?: string;
  variant?: "personal" | "workshop";
}

export default function ProjectCard({
  slug,
  detailPath,
  title,
  technologies,
  participantCount = 1,
  referentialPoints = [],
  category,
  icon,
  year,
  variant = "personal",
}: ProjectCardProps) {
  const projectPath = detailPath ?? (slug
    ? `/projects/${slug}`
    : undefined);

  return (
    <article className={`expandable-project-card expandable-project-card--${variant}`}>
      <Link
        className="expandable-project-card__trigger"
        to={projectPath ?? "#"}
        aria-label={`Voir la page du projet ${title}`}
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
        <span className="expandable-project-card__indicators" aria-label="Indicateurs du projet">
          <span title="Langage principal">{"<>"} {technologies[0] ?? "À compléter"}</span>
          <span title="Concept">◉ {category}</span>
          <span title="Nombre de participants">👥 {participantCount}</span>
        </span>
        {referentialPoints.length > 0 && (
          <span className="expandable-project-card__referential">
            Référentiel : {referentialPoints.join(" · ")}
          </span>
        )}
        <span className="expandable-project-card__footer">
          <span className="expandable-project-card__category">{category}</span>
          <span className="expandable-project-card__action">
            Voir la page du projet
            <span aria-hidden="true">↗</span>
          </span>
        </span>
      </Link>
    </article>
  );
}
