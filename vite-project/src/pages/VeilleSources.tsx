import { Link } from "react-router-dom";
import { newsItems } from "./Veille";
import "./Veille.css";

export default function VeilleSources() {
  const sources = [...newsItems].sort((a, b) =>
    b.sortDate.localeCompare(a.sortDate),
  );

  return (
    <section className="veille-container">
      <div className="veille-hero">
        <p className="section-label">SOURCES DE LA VEILLE</p>
        <div className="veille-hero-content">
          <h1>Entrées sources</h1>
          <p>
            Liste des sources et références utilisées pour construire la synthèse.
            Chaque entrée conserve sa date, son éditeur et son lien lorsqu’il est disponible.
          </p>
          <Link className="veille-sources-link" to="/veille">← Retour à la synthèse</Link>
        </div>
      </div>

      <section className="news-grid-section">
        <div className="container">
          <div className="news-grid">
            {sources.map((item) => (
              <article className="news-card veille-source-card" key={item.id}>
                <div className="news-header">
                  <div className="news-icon">{item.icon}</div>
                  <div className="news-meta">
                    <span className="news-week">{item.week}</span>
                    <span className="news-date">{item.date}</span>
                  </div>
                  <span className="news-category">{item.category}</span>
                </div>
                <h2 className="news-title">{item.title}</h2>
                {item.source && <p className="news-source">Source : {item.source}</p>}
                <p className="news-description">{item.description}</p>
                {item.relevance && (
                  <p className="news-relevance">
                    <strong>Intérêt pour la problématique : </strong>
                    {item.relevance}
                  </p>
                )}
                {item.preparation && (
                  <p className="news-preparation">{item.preparation}</p>
                )}
                {item.link ? (
                  <a
                    className="news-source-link"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Consulter la source ↗
                  </a>
                ) : (
                  <p className="news-no-link">Lien direct non disponible.</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
