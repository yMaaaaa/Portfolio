import { Link } from "react-router-dom";
import "./Competences.css";

const domains = [
  {
    label: "B1",
    title: "Support et mise à disposition de services informatiques",
    description:
      "Gérer le patrimoine informatique, répondre aux incidents et assister les utilisateurs.",
    skills: ["Gérer le patrimoine", "Assistance", "Incidents", "Évolutions"],
    projects: [{ label: "Serveur Windows", to: "/ateliers-pro/windows-server" }],
  },
  {
    label: "B2",
    title: "Conception et développement d’applications",
    description:
      "Concevoir, développer et maintenir des applications adaptées aux besoins exprimés.",
    skills: ["Analyse", "Conception", "Développement", "Tests", "Maintenance"],
    projects: [
      { label: "Gestion Mission", to: "/ateliers-pro/gestion-mission" },
      { label: "mvc-app", to: "/ateliers-pro/mvc-app" },
      { label: "Gestion Agent", to: "/ateliers-pro/gestion-agent" },
      { label: "API RESTful", to: "/projects/api-restful-e-commerce" },
    ],
  },
  {
    label: "B3",
    title: "Présence en ligne de l’organisation",
    description:
      "Concevoir et maintenir une présence en ligne répondant aux objectifs de l’organisation.",
    skills: ["Interface", "Contenu", "Référencement", "Responsive design"],
    projects: [{ label: "Site CV en ligne", to: "/ateliers-pro/cv-en-ligne" }],
  },
  {
    label: "B4",
    title: "Organisation personnelle et mode projet",
    description:
      "Organiser son travail et collaborer dans le cadre d’un projet informatique.",
    skills: ["Planification", "Travail en équipe", "Agilité", "Documentation"],
    projects: [{ label: "Ludik&Serious", to: "/ateliers-pro/agile-php" }],
  },
  {
    label: "B5",
    title: "Données et sécurité",
    description:
      "Organiser les données, sécuriser les accès et intégrer les exigences de confidentialité.",
    skills: ["Bases de données", "Sécurité", "RGPD", "Authentification"],
    projects: [
      { label: "Passtonhack", to: "/ateliers-pro/passtonhack" },
      { label: "TryHackMe", to: "/ateliers-pro/tryhackme" },
      { label: "API RESTful", to: "/projects/api-restful-e-commerce" },
    ],
  },
  {
    label: "B6",
    title: "Développement professionnel",
    description:
      "Construire et actualiser son parcours professionnel à partir des compétences acquises.",
    skills: ["Veille", "Portfolio", "Certification", "Autoformation"],
    projects: [{ label: "Veille technologique", to: "/veille" }],
  },
];

export default function Competences() {
  return (
    <section className="page-section competences-page">
      <div className="page-heading">
        <p className="section-label">05 — SAVOIR-FAIRE</p>
        <h1 className="page-title">Compétences</h1>
        <p className="page-intro">
          Un socle de compétences en développement logiciel et web, enrichi par
          la pratique des systèmes, des bases de données et du travail en mode
          projet.
        </p>
      </div>

      <div className="grid-container competence-grid">
        {domains.map((domain) => (
          <article className="card competence-card" key={domain.title}>
            <p className="section-label">{domain.label}</p>
            <h2>{domain.title}</h2>
            <p>{domain.description}</p>
            <div className="tag-container">
              {domain.skills.map((skill) => (
                <span className="tag" key={skill}>{skill}</span>
              ))}
            </div>
            {domain.projects.length > 0 && (
              <div className="competence-project-links">
                <span>Projets liés</span>
                {domain.projects.map((project) => (
                  <Link key={project.to} to={project.to}>{project.label} ↗</Link>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="competence-note">
        <div>
          <p className="section-label">EN PRATIQUE</p>
          <h2>Les compétences se construisent dans les projets.</h2>
        </div>
        <Link className="text-link" to="/ateliers-pro">
          Voir les ateliers professionnels ↗
        </Link>
      </div>
    </section>
  );
}
