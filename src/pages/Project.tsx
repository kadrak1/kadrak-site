import { Link, useParams } from "react-router-dom";
import projects from "../data/projects.json";

export default function Project() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);

  if (!p) {
    return (
      <div className="container page">
        <Link to="/" className="back">← На главную</Link>
        <h1>Не нашёл такой проект</h1>
      </div>
    );
  }

  return (
    <div className="container page">
      <Link to="/#projects" className="back">← Все проекты</Link>
      <h1>{p.title}</h1>
      <div className="meta mono">
        <span>{p.num}</span>
        <span>{p.tag}</span>
        <span>{p.status === "live" ? "работает" : p.status}</span>
      </div>
      <p className="lead" style={{ maxWidth: "60ch" }}>{p.description}</p>

      <p className="mono" style={{ marginTop: "1.8rem", color: "var(--muted)" }}>стек</p>
      <ul className="stack-list">
        {p.stack.map((s) => <li key={s} className="mono">{s}</li>)}
      </ul>

      {p.screenshot ? (
        <img src={p.screenshot} alt={`Скриншот ${p.title}`} style={{ maxWidth: "100%", borderRadius: 8, marginTop: "1.8rem" }} />
      ) : (
        <div className="placeholder">Скриншот появится позже.</div>
      )}

      {p.url ? (
        <a className="btn" href={p.url} target="_blank" rel="noreferrer">Открыть {p.url.replace("https://", "")} →</a>
      ) : (
        <div className="placeholder">Внешняя ссылка: только из домашней сети.</div>
      )}
    </div>
  );
}
