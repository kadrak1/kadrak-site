import hobbies from "../data/hobbies.json";
import { Link } from "react-router-dom";

export default function Hobbies() {
  const np = hobbies.nowPlaying;
  return (
    <div className="container page hobbies">
      <Link to="/" className="back">← На главную</Link>
      <h1>Увлечения</h1>
      <p className="lead">Чем я занимаюсь вне работы: игры, книги, сериалы.</p>

      <h2>В последнее время играю</h2>
      {np && np.title ? (
        <div className="now-playing">
          <span className="np-icon">{np.icon}</span>
          {np.url ? (
            <a href={np.url} target="_blank" rel="noreferrer" className="np-title">{np.title}</a>
          ) : (
            <span className="np-title">{np.title}</span>
          )}
          {np.note && <span className="np-note">{np.note}</span>}
        </div>
      ) : (
        <div className="placeholder">Скоро расскажу.</div>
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
