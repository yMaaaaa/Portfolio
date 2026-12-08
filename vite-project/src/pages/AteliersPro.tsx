import { useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import "./AteliersPro.css";

type SchoolYear = "Première année" | "Deuxième année";

export interface Workshop {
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
  year: SchoolYear;
  icon: string;
  link?: string;
}

export const workshops: Workshop[] = [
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
    participantCount: 2,
    referentialPoints: ["À compléter"],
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
    contentBlocks: [
      {
        type: "image",
        src: "/Portfolio/images/projets/reseaulogique.png",
        alt: "Schéma du réseau logique",
      },
      {
        type: "text",
        text: "Le schéma logique représente l’organisation des services, des domaines et des relations entre les équipements.",
      },
      {
        type: "image",
        src: "/Portfolio/images/projets/reaseauphysique.png",
        alt: "Schéma du réseau physique",
      },
      {
        type: "text",
        text: "Le schéma physique décrit les équipements connectés, les câbles et les liens matériels du réseau.",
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
    participantCount: 1,
    referentialPoints: ["À compléter"],
    images: [
      {
        src: "/Portfolio/images/projets/oldsitecv.png",
        alt: "Ancien Site CV",
      },
    ],
    contentBlocks: [
      {
        type: "image",
        src: "/Portfolio/images/projets/oldsitecv.png",
        alt: "Ancien site CV",
      },
      {
        type: "text",
        text: "Cette capture montre la présentation du parcours, des compétences et des réalisations dans l’ancien site CV.",
      },
    ],
    category: "Développement web",
    year: "Première année",
    icon: "🎯",
    link: "https://github.com/yMaaaaa/cvstatique",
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
    participantCount: 1,
    referentialPoints: ["À compléter"],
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
    contentBlocks: [
      {
        type: "image",
        src: "/Portfolio/images/projets/gestionM.png",
        alt: "Menu Principal",
      },
      {
        type: "text",
        text: "Le menu principal donne accès aux différentes fonctions de gestion des missions.",
      },
      {
        type: "image",
        src: "/Portfolio/images/projets/gestionM2.png",
        alt: "Menu Mission",
      },
      {
        type: "text",
        text: "Le module Mission centralise la consultation et la navigation entre les missions enregistrées.",
      },
      {
        type: "image",
        src: "/Portfolio/images/projets/gestionM3.png",
        alt: "Menu Ajouter Mission",
      },
      {
        type: "text",
        text: "Le formulaire d’ajout permet de saisir les informations nécessaires à la création d’une mission.",
      },
      {
        type: "image",
        src: "/Portfolio/images/projets/gestionM4.png",
        alt: "Menu Consulter Mission",
      },
      {
        type: "text",
        text: "La vue de consultation affiche les informations enregistrées pour vérifier les missions existantes.",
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
    participantCount: 1,
    referentialPoints: ["À compléter"],
    images: [
      {
        src: "/Portfolio/images/projets/mvcapp1.jpg",
        alt: "Projet PHP MVC-APP",
      },
      {
        src: "/Portfolio/images/projets/mvcapp2.jpg",
        alt: "Projet PHP MVC-APP",
      },
      {
        src: "/Portfolio/images/projets/mvcapp3.jpg",
        alt: "Projet PHP MVC-APP",
      },
    ],
    contentBlocks: [
      {
        type: "image",
        src: "/Portfolio/images/projets/mvcapp1.png",
        alt: "Première vue du projet PHP MVC",
      },
      {
        type: "text",
        text: "Cette première vue présente l’interface principale de l’application de gestion de produits.",
      },
      {
        type: "image",
        src: "/Portfolio/images/projets/mvcapp2.png",
        alt: "Deuxième vue du projet PHP MVC",
      },
      {
        type: "text",
        text: "Cette vue illustre une fonctionnalité applicative reliée aux produits ou à leur consultation.",
      },
      {
        type: "image",
        src: "/Portfolio/images/projets/mvcapp3.png",
        alt: "Troisième vue du projet PHP MVC",
      },
      {
        type: "text",
        text: "Cette dernière capture met en évidence le résultat d’une action ou l’affichage des données dans l’application.",
      },
    ],
    category: "Développement web",
    year: "Deuxième année",
    icon: "📦",
  },
  {
    id: "gestion-mission-android",
    title: "Application Android — Gestion Mission",
    description:
      "Application Android de gestion de missions, conçue pour consulter et organiser les informations liées aux missions.",
    details: ["Application mobile Android dédiée à la gestion de missions."],
    technologies: ["Android", "Java"],
    competencies: ["Développement mobile", "Programmation Java", "Gestion d'informations"],
    participantCount: 1,
    referentialPoints: ["À compléter"],
    images: [
      {
        src: "/Portfolio/images/projets/gestionMissionAndroid1.png",
        alt: "Gestion de Missions Android",
      },
      {
        src: "/Portfolio/images/projets/gestionMissionAndroid2.png",
        alt: "Gestion de Missions Android",
      },
      {
        src: "/Portfolio/images/projets/gestionMissionAndroid3.png",
        alt: "Gestion de Missions Android",
      },
      {
        src: "/Portfolio/images/projets/gestionMissionAndroid4.png",
        alt: "Gestion de Missions Android",
      },
    ],
    contentBlocks: [
      {
        type: "image",
        src: "/Portfolio/images/projets/gestionMissionAndroid1.png",
        alt: "Première interface Android de gestion des missions",
      },
      {
        type: "text",
        text: "Cette vue constitue l’écran principal de l’application Android et permet d’accéder aux informations disponibles.",
      },
      {
        type: "image",
        src: "/Portfolio/images/projets/gestionMissionAndroid2.png",
        alt: "Deuxième interface Android de gestion des missions",
      },
      {
        type: "text",
        text: "Cet écran présente la navigation ou la consultation des missions enregistrées.",
      },
      {
        type: "image",
        src: "/Portfolio/images/projets/gestionMissionAndroid3.png",
        alt: "Troisième interface Android de gestion des missions",
      },
      {
        type: "text",
        text: "Cette interface illustre une saisie, une sélection ou une action réalisée dans l’application.",
      },
      {
        type: "image",
        src: "/Portfolio/images/projets/gestionMissionAndroid4.png",
        alt: "Quatrième interface Android de gestion des missions",
      },
      {
        type: "text",
        text: "Cette dernière vue montre le rendu final ou le détail des missions consultées.",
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
    participantCount: 4,
    referentialPoints: ["À compléter"],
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
    id: "passtonhack",
    title: "Top 114/812 Passtonhack 2025/2026",
    description:
      "Réalisation collective de défis de cybersécurité sur la plateforme Passtonhack.",
    details: ["Classement : 114e sur 812.", "21 défis réalisés sur 22."],
    technologies: ["Kali Linux", "Wireshark", "Nmap", "Hydra", "OSINT", "Cryptographie"],
    competencies: ["Sécurité informatique", "Analyse", "Résolution de problèmes", "Cryptographie"],
    participantCount: 4,
    referentialPoints: ["À compléter"],
    images: [],
    category: "Cybersécurité",
    year: "Première année",
    icon: "🔒",
  },
  {
    id: "tryhackme",
    title: "Top 7% TryHackMe",
    description:
      "Accomplissement de parcours pratiques de cybersécurité sur TryHackMe.",
    details: ["Classement dans le top 7 % de la plateforme."],
    technologies: ["Kali Linux", "Wireshark", "Metasploit", "Nmap", "Reverse Engineering"],
    competencies: ["Sécurité informatique", "Analyse", "Résolution de problèmes"],
    participantCount: 1,
    referentialPoints: ["À compléter"],
    images: [
      {
        src: "/Portfolio/images/projets/tryhackmebanner.png",
        alt: "Bannière TryHackMe",
      },
    ],
    contentBlocks: [
      {
        type: "image",
        src: "/Portfolio/images/projets/tryhackmebanner.png",
        alt: "Bannière de profil TryHackMe",
      },
      {
        type: "text",
        text: "Cette bannière présente les progrès publics réalisés sur TryHackMe, incluant les salles, le classement et les compétences mises en pratique.",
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
            slug={workshop.id}
            detailPath={`/ateliers-pro/${workshop.id}`}
            title={workshop.title}
            description={workshop.description}
            details={workshop.details}
            technologies={workshop.technologies}
            competencies={workshop.competencies}
            participantCount={workshop.participantCount}
            referentialPoints={workshop.referentialPoints}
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
