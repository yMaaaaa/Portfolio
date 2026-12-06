import { useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import "./AteliersPro.css";

type SchoolYear = "Première année" | "Deuxième année";

interface Workshop {
  id: string;
  title: string;
  description: string;
  details: string[];
  technologies: string[];
  competencies: string[];
  images: { src: string; alt: string }[];
  category: string;
  year: SchoolYear;
  icon: string;
  link?: string;
}

const workshops: Workshop[] = [
  {
    id: "windows-server",
    title: "Gestion d'un Serveur Windows",
    description:
      "Installation, configuration et maintenance d'un serveur Windows : gestion des utilisateurs, des groupes et des ressources partagées avec Active Directory.",
    details: [
      "Gestion des utilisateurs et des groupes avec Active Directory.",
      "Configuration des ressources partagées.",
    ],
    technologies: ["Windows Server", "Active Directory", "Réseau"],
    competencies: ["Administration système", "Gestion des comptes", "Partage de ressources"],
    images: [
      {
        src: "/Portfolio/images/projets/reseaulogique.png",
        alt: "Schéma Réseau Logique",
      },
      {
        src: "/Portfolio/images/projets/reaseauphysique.png",
        alt: "Schéma Réseau Physique",
      },
    ],
    category: "Systèmes",
    year: "Première année",
    icon: "🖥️",
  },
  {
    id: "cv-en-ligne",
    title: "Site CV en ligne",
    description:
      "Création d'un site pour présenter mon parcours, mes compétences et mes projets, avec une interface responsive.",
    details: ["Présentation en ligne du parcours et des réalisations."],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    competencies: ["Intégration web", "Responsive design", "Développement frontend"],
    images: [
      {
        src: "/Portfolio/images/projets/oldsitecv.png",
        alt: "Ancien Site CV",
      },
    ],
    category: "Développement web",
    year: "Première année",
    icon: "🎯",
    link: "https://github.com/yMaaaaa/cvstatique",
  },
  {
    id: "hardware-store",
    title: "Site de vente de produits hardware en ligne",
    description:
      "Application de vente en ligne pour une boutique de matériel informatique, avec catalogue, panier et interface d'administration des commandes.",
    details: [
      "Catalogue de produits et panier d'achat.",
      "Interface d'administration pour la gestion des commandes.",
    ],
    technologies: ["Angular", "TypeScript", "Java", "MySQL"],
    competencies: ["Développement frontend", "Gestion de données", "Application e-commerce"],
    images: [
      {
        src: "/Portfolio/images/projets/placeholder.jpg",
        alt: "Illustration de l'Application",
      },
    ],
    category: "Application",
    year: "Première année",
    icon: "🛒",
  },
  {
    id: "gestion-mission",
    title: "Application Java — Gestion Mission",
    description:
      "Application Java de gestion des missions, avec une interface graphique connectée à une base de données via JDBC.",
    details: [
      "Application Java avec interface graphique.", 
      "Connexion à la base de données via JDBC.", 
      "Gestion de Missions, d'Agents et de Participations (Agent(e) affilié(e) à une Mission).",
      "Base de donnée en local avec WampServer."
    ],
    technologies: [
      "Java", "Interface graphique", "JDBC"
    ],
    competencies: [
      "Programmation orientée objet", "Conception d'interface", "Accès aux données"
    ],
    images: [
      {
        src: "/Portfolio/images/projets/gestionM.png",
        alt: "Menu Principal",
      },
            {
        src: "/Portfolio/images/projets/gestionM2.png",
        alt: "Menu Mission",
      },
            {
        src: "/Portfolio/images/projets/gestionM3.png",
        alt: "Menu Ajouter Mission",
      },
            {
        src: "/Portfolio/images/projets/gestionM4.png",
        alt: "Menu Consulter Mission",
      },
    ],
    category: "Application",
    year: "Deuxième année",
    icon: "☕",
    link: "https://github.com/yMaaaaa/gestion_mission",
  },
  {
    id: "mvc-app",
    title: "Application PHP — mvc-app",
    description:
      "Application de gestion de produits en PHP organisée selon le modèle MVC.",
    details: ["Gestion de produits dans une application PHP organisée en MVC."],
    technologies: ["PHP", "MVC", "MySQL"],
    competencies: ["Développement backend", "Architecture MVC", "Gestion de données"],
    images: [
      {
        src: "/Portfolio/images/projets/placeholder.jpg",
        alt: "Projet PHP MVC-APP",
      },
    ],
    category: "Développement web",
    year: "Deuxième année",
    icon: "📦",
  },
  {
    id: "gestion-agent",
    title: "Application Android — Gestion Agent",
    description:
      "Application Android de gestion d'agents, conçue pour consulter et organiser les informations liées aux agents.",
    details: ["Application mobile Android dédiée à la gestion d'agents."],
    technologies: ["Android", "Java"],
    competencies: ["Développement mobile", "Programmation Java", "Gestion d'informations"],
    images: [
      {
        src: "/Portfolio/images/projets/placeholder.jpg",
        alt: "Gestion d'Agent Android",
      },
    ],
    category: "Application mobile",
    year: "Deuxième année",
    icon: "📱",
  },
  {
    id: "agile-php",
    title: "Ludik&Serious (Application PHP réalisée en méthode agile)",
    description:
      "Application PHP développée en groupe en appliquant une méthode agile, avec un suivi collaboratif des étapes du projet.",
    details: [
      "Projet PHP réalisé en groupe.",
      "Dépôt du projet disponible sur GitHub.",
    ],
    technologies: ["PHP", "Méthode agile", "Travail en équipe"],
    competencies: ["Développement PHP", "Travail collaboratif", "Méthode agile"],
    images: [
      {
        src: "/Portfolio/images/projets/placeholder.jpg",
        alt: "Ludik&Serious App",
      },
    ],
    category: "Développement web",
    year: "Deuxième année",
    icon: "🔄",
    link: "https://github.com/yMaaaaa/devops-projet",
  },
  {
    id: "cybersecurity-challenges",
    title: "Top 114/812 Passtonhack 2025/2026 + Top 7% TryHackMe",
    description:
      "Accomplissement de défis de cybersécurité sur les plateformes Passtonhack (21/22) et TryHackMe, démontrant des compétences avancées en sécurité informatique et en résolution de problèmes complexes.",
    details: [
      "Classement Passtonhack : 114e sur 812, avec 21 défis sur 22.",
      "Classement TryHackMe : top 15%.",
    ],
    technologies: [
      "Kali Linux",
      "Wireshark",
      "Metasploit",
      "Nmap",
      "Hydra",
      "OSINT",
      "Reverse Engineering",
      "Cryptographie",
    ],
    competencies: [
      "Sécurité informatique",
      "Analyse",
      "Résolution de problèmes",
      "Cryptographie",
    ],
    images: [
      {
        src: "/Portfolio/images/projets/tryhackmebanner.png",
        alt: "Bannière TryHackMe",
      },
    ],
    category: "Cybersécurité",
    year: "Première année",
    icon: "🔒",
    link: "https://tryhackme.com/p/yMAAAAA",
  },
];

const schoolYears = ["Toutes les années", "Première année", "Deuxième année"] as const;

export default function AteliersPro() {
  const [activeYear, setActiveYear] =
    useState<(typeof schoolYears)[number]>("Toutes les années");

  const filteredWorkshops =
    activeYear === "Toutes les années"
      ? workshops
      : workshops.filter((workshop) => workshop.year === activeYear);

  return (
    <section className="page-section ateliers-page">
      <div className="page-heading">
        <p className="section-label">03 — PROJETS SCOLAIRES</p>
        <h1 className="page-title">Ateliers Pro</h1>
        <p className="page-intro">
          Les projets réalisés pendant ma formation, présentés séparément de mes
          projets personnels. Filtrez-les par année de BTS.
        </p>
      </div>

      <div className="atelier-year-filters" aria-label="Filtrer les ateliers par année">
        {schoolYears.map((year) => (
          <button
            key={year}
            type="button"
            className={`atelier-year-filter${activeYear === year ? " active" : ""}`}
            aria-pressed={activeYear === year}
            onClick={() => setActiveYear(year)}
          >
            {year}
          </button>
        ))}
      </div>

      <div className="atelier-project-grid">
        {filteredWorkshops.map((workshop) => (
          <ProjectCard
            key={workshop.id}
            title={workshop.title}
            description={workshop.description}
            details={workshop.details}
            technologies={workshop.technologies}
            competencies={workshop.competencies}
            images={workshop.images}
            category={workshop.category}
            icon={workshop.icon}
            year={workshop.year}
            link={workshop.link}
            variant="workshop"
          />
        ))}
      </div>

      <section className="ateliers-callout">
        <div>
          <p className="section-label">PROJETS PERSONNELS</p>
          <h2>Des réalisations en dehors des ateliers scolaires.</h2>
          <p>
            Retrouvez les projets personnels sur une page dédiée, distincte des
            projets réalisés en formation.
          </p>
        </div>
        <Link className="button-link" to="/projects">
          Voir mes projets perso <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </section>
  );
}
