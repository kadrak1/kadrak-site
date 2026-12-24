import { Link } from "react-router-dom";
import NowPlaying from "../components/NowPlaying";
import projects from "../data/projects.json";
import site from "../data/site.json";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="section">
        <div className="container hero">
          <div className="avatar">
            <img src="/img/ivan.jpg?v=3" alt={site.hero.name} />
          </div>
          <div>
            <h1>{site.hero.name}</h1>
            <NowPlaying />
            <p className="lead">{site.hero.lead}</p>
          </div>
        </div>
      </section>

      {/* Проекты */}
      <section className="section" id="projects">
        <div className="container">
          <p className="section-label">Проекты</p>
          <p className="lead">Личные сервисы, живущие на собственном железе.</p>
          <div style={{ marginTop: "2rem" }}>
            {projects.map((p) =>
              p.url ? (
                <a key={p.slug} href={p.url} target="_blank" rel="noreferrer" className="project-row">
                  <span className="num mono">{p.num}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p className="summary">{p.summary}</p>
                  </div>
                  <span className="tag mono">{p.tag} ↗</span>
                </a>
              ) : (
                <Link key={p.slug} to={`/projects/${p.slug}`} className="project-row">
                  <span className="num mono">{p.num}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p className="summary">{p.summary}</p>
                  </div>
                  <span className="tag mono">{p.tag}</span>
                </Link>
              )
            )}
            <div style={{ borderTop: "1px solid var(--border)" }} />
          </div>
        </div>
      </section>

      {/* Обо мне */}
      <section className="section" id="about">
        <div className="container">
          <p className="section-label">Обо мне</p>
          <p className="lead">{site.about.lead}</p>
          <ul className="facts">
            {site.about.facts.map((f) => (
              <li key={f.k}>
                <span className="k mono">{f.k}</span>
                <span>{f.v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Контакты */}
      <section className="section" id="contact">
        <div className="container">
          <p className="section-label">Контакты</p>
          <div style={{ marginTop: "1.4rem" }}>
            {site.contacts.map((c) => (
              <a className="contact-row" key={c.label} href={c.url} target={c.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <span className="label">{c.label}</span>
                <span className="value">{c.value}</span>
              </a>
            ))}
            <div style={{ borderTop: "1px solid var(--border)" }} />
            <a className="resume-cta" href="/resume">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              <span>
                <strong>Резюме</strong>
                <small>опыт, навыки, образование · PDF</small>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Сейчас слушаю */}
      <section className="section" id="music">
        <div className="container">
          <NowPlaying />
        </div>
      </section>
    </>
  );
}
