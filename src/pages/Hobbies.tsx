import hobbies from "../data/hobbies.json";
import { Link } from "react-router-dom";

type NowItem = { label: string; icon: string; title: string; url?: string; note?: string };

export default function Hobbies() {
  const now = Object.entries(hobbies.now) as [string, NowItem][];
  const active = now.filter(([, v]) => v.title);

  return (
    <div className="container page hobbies">
      <Link to="/" className="back">← На главную</Link>
      <h1>Увлечения</h1>
      <p className="lead">Чем я занимаюсь вне работы: игры, книги, сериалы.</p>

      <h2>Сейчас</h2>
      {active.length > 0 ? (
        <div className="now-grid">
          {active.map(([key, v]) => (
            <div className="now-playing" key={key}>
              <span className="np-icon">{v.icon}</span>
              <span className="np-body">
                <span className="np-label mono">{v.label}</span>
                {v.url ? (
                  <a href={v.url} target="_blank" rel="noreferrer" className="np-title">{v.title}</a>
                ) : (
                  <span className="np-title">{v.title}</span>
                )}
                {v.note && <span className="np-note">{v.note}</span>}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="placeholder">Пока пусто — скоро что-нибудь начну.</div>
      )}

      {hobbies.sections.map((s) => (
        <section key={s.id}>
          <h2>{s.title}</h2>
          {s.note && <p className="mono muted section-note">{s.note}</p>}
          {s.items.length > 0 ? (
            <ul className="hobby-list">
              {(s.items as { title: string; url?: string }[]).map((it, j) => (
                <li key={j}>
                  {it.url ? (
                    <a href={it.url} target="_blank" rel="noreferrer">{it.title}</a>
                  ) : it.title}
                </li>
              ))}
            </ul>
          ) : (
            <div className="placeholder">{s.placeholder}</div>
          )}
        </section>
      ))}
    </div>
  );
}
