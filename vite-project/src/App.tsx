import { useEffect, useState } from "react";
import { BrowserRouter as Router, Link, Route, Routes } from "react-router-dom";
import emailjs from "@emailjs/browser";
import "./App.css";
import { Contact, Home, Navbar, Personal, Projects, Veille } from "./exports";
import AteliersPro from "./pages/AteliersPro";
import Competences from "./pages/Competences";
import CurriculumVitae from "./pages/CurriculumVitae";
import Stage from "./pages/Stage";
import PageMotion from "./components/PageMotion/PageMotion";
import ProjectDetail from "./pages/ProjectDetail";
import VeilleSources from "./pages/VeilleSources";
import { projects } from "./pages/Projects";
import { workshops } from "./pages/AteliersPro";

type Theme = "light" | "space";

function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    localStorage.getItem("portfolio-theme") === "space" ? "space" : "light",
  );

  useEffect(() => {
    emailjs.init("dXvlabuIz8Joye0NS");
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return (
    <Router basename="/Portfolio/">
      <div className="app" data-theme={theme}>
        <div className="space-background" aria-hidden="true">
          <span className="space-planet space-planet--large" />
          <span className="space-planet space-planet--small" />
          <span className="space-star space-star--one" />
          <span className="space-star space-star--two" />
          <span className="space-star space-star--three" />
          <span className="space-star space-star--four" />
        </div>
        <PageMotion />
        <Navbar
          theme={theme}
          onToggleTheme={() =>
            setTheme((currentTheme) => (currentTheme === "light" ? "space" : "light"))
          }
        />
        <main className="site-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cv" element={<CurriculumVitae />} />
            <Route path="/stage/*" element={<Stage />} />
            <Route path="/ateliers-pro" element={<AteliersPro />} />
            <Route path="/veille" element={<Veille />} />
            <Route path="/veille/sources" element={<VeilleSources />} />
            <Route path="/competences" element={<Competences />} />
            <Route path="/projects" element={<Projects />} />
            <Route
              path="/projects/:projectId"
              element={<ProjectDetail projects={projects} backTo="/projects" backLabel="Retour aux projets personnels" />}
            />
            <Route
              path="/ateliers-pro/:projectId"
              element={<ProjectDetail projects={workshops} backTo="/ateliers-pro" backLabel="Retour aux ateliers" />}
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="/personal" element={<Personal />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Mattéo Douteaud</span>
          <span>
            <a href="mailto:mdouteaud.pro@gmail.com">Email</a>
            {" · "}
            <Link to="/contact">Formulaire de contact</Link>
            {" · "}
            <Link to="/projects">Projets perso</Link>
          </span>
        </footer>
      </div>
    </Router>
  );
}

export default App;
