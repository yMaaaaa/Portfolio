import "./Projects.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard/ProjectCard";

export interface Project {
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
  link?: string;
}

export const projects: Project[] = [
  {
    id: "api-restful-e-commerce",
    title: "API RESTful E-commerce",
    description:
      "API backend pour un e-commerce fictif spécialisé dans la vente de voitures, avec authentification JWT et notifications par e-mail.",
    details: [
      "API organisée autour de routes, contrôleurs et middlewares.",
      "Gestion de l'authentification avec JWT et envoi de notifications par e-mail.",
    ],
    technologies: ["Node.js", "Express", "PostgreSQL", "JWT"],
    competencies: [
      "Conception d'API REST",
      "Authentification",
      "Développement backend",
      "Base de données relationnelle",
    ],
    participantCount: 1,
    referentialPoints: ["À compléter"],
    images: [
      {
        src: "/Portfolio/images/projets/placeholder.jpg",
        alt: "API RESTful sous Postman",
      },
    ],
    category: "Backend",
    icon: "💳",
    link: "https://github.com/yMaaaaa/apiecom",
  },
  {
    id: "drawmepix",
    title: "DrawMePix",
    description:
      "Éditeur de pixel art léger et multiplateforme, développé en Rust avec egui, pour créer et exporter des dessins pixelisés.",
    details: [
      "Canvas personnalisable de 4 × 4 à 4096 × 4096 pixels, avec transparence.",
      "Outils de dessin : pinceau, remplissage, ligne, rectangle, cercle, sélection, pipette et gomme.",
      "Historique d'annulation et de rétablissement, ouverture et export d'images PNG.",
      "Application native multiplateforme pour Windows, macOS et Linux.",
    ],
    technologies: ["Rust", "egui", "PNG"],
    competencies: [
      "Développement logiciel",
      "Développement d'interface graphique",
      "Traitement d'images",
      "Conception d'outils de dessin",
    ],
    participantCount: 1,
    referentialPoints: ["À compléter"],
    images: [
      {
        src: "/Portfolio/images/projets/drawmepix.png",
        alt: "DrawMePix",
      },
    ],
    contentBlocks: [
      {
        type: "image",
        src: "/Portfolio/images/projets/drawmepix.png",
        alt: "Interface de DrawMePix",
      },
      {
        type: "text",
        text: "Cette interface présente le canvas de dessin et les principaux outils permettant de créer ou modifier une image pixel par pixel.",
      },
    ],
    category: "Application desktop",
    icon: "🎨",
    link: "https://github.com/yMaaaaa/drawmepix",
  },
];

const competencies = [
  {
    title: "Développement Web",
    emoji: "💻",
    description: "Conception et développement d'applications modernes",
  },
  {
    title: "Architecture",
    emoji: "🏗️",
    description: "Design scalable et bonnes pratiques",
  },
  {
    title: "Base de Données",
    emoji: "🗄️",
    description: "MySQL, PostgreSQL, optimisation des requêtes",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const categories = ["Tous", ...new Set(projects.map((project) => project.category))];
  const filteredProjects =
    activeCategory === "Tous"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="projects-container">
      <section className="projects-hero">
        <div className="projects-hero-content">
          <p className="section-label">PROJETS PERSONNELS</p>
          <h1>Mes projets</h1>
          <p>
            Des réalisations personnelles, distinctes des projets scolaires
            présentés dans les Ateliers Pro.
          </p>
        </div>
      </section>

      <section className="filter-section" aria-label="Filtrer les projets personnels">
        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn${activeCategory === category ? " active" : ""}`}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="projects-grid-section" aria-label="Liste des projets">
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.title}
              {...project}
              detailPath={`/projects/${project.id}`}
            />
          ))}
        </div>
      </section>

      <section className="competencies-section">
        <h2>Domaines de compétences</h2>
        <div className="competencies-grid">
          {competencies.map((competency) => (
            <article className="competency-item" key={competency.title}>
              <div className="comp-icon" aria-hidden="true">
                {competency.emoji}
              </div>
              <h3>{competency.title}</h3>
              <p>{competency.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-cta">
        <div className="cta-content">
          <h2>À la recherche de projets scolaires ?</h2>
          <p>Consultez les réalisations effectuées pendant ma formation.</p>
          <Link to="/ateliers-pro" className="cta-button">
            Voir les Ateliers Pro
          </Link>
        </div>
      </section>
    </div>
  );
}
