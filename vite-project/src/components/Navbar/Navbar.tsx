import { Link, NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

interface NavbarProps {
  theme: "light" | "space";
  onToggleTheme: () => void;
}

const pages = [
  { to: "/", label: "Accueil", end: true },
  { to: "/cv", label: "Curriculum Vitae" },
  { to: "/stage", label: "Stages", stage: true },
  { to: "/ateliers-pro", label: "Ateliers Pro" },
  { to: "/projects", label: "Projets perso" },
  { to: "/veille", label: "Veille" },
  { to: "/competences", label: "Compétences" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const { pathname } = useLocation();

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" aria-label="Mattéo Douteaud, accueil">
          M<span>.</span>D
        </Link>
        <nav aria-label="Navigation principale">
          <ul className="nav-list">
            {pages.map((page) => (
              <li className={`nav-item ${page.stage ? "nav-item--stage" : ""}`} key={page.to}>
                <NavLink
                  end={page.end}
                  to={page.to}
                  className={({ isActive }) =>
                    `nav-link ${isActive || (page.stage && pathname.startsWith("/stage")) ? "active" : ""}`
                  }
                  aria-haspopup={page.stage ? "true" : undefined}
                >
                  {page.label}
                  {page.stage && <span className="nav-caret" aria-hidden="true">⌄</span>}
                </NavLink>
                {page.stage && (
                  <ul className="stage-menu">
                    <li>
                      <NavLink to="/stage/siinova">SIINOVA</NavLink>
                    </li>
                    <li>
                      <NavLink to="/stage/fabrique-numerique">
                        Fabrique Numérique
                      </NavLink>
                    </li>
                  </ul>
                )}
              </li>
            ))}
            <li className="nav-item nav-item--theme">
              <button
                className="theme-toggle"
                type="button"
                aria-pressed={theme === "space"}
                aria-label={theme === "space" ? "Activer le thème clair" : "Activer le thème spatial"}
                onClick={onToggleTheme}
              >
                <span aria-hidden="true">{theme === "space" ? "☀️" : "🌙"}</span>
                <span>{theme === "space" ? "Clair" : "Espace"}</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
