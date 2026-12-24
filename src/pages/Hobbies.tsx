import hobbies from "../data/hobbies.json";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

type NowItem = { label: string; icon: string; title: string; url?: string; note?: string };
type SpotifyState = { fetched: number; playing: boolean; title: string; artists: string; art: string; url: string };

function useNowPlaying(endpoint: string) {
  const [state, setState] = useState<SpotifyState | null>(null);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const r = await fetch(endpoint);
        const d = await r.json();
        if (alive && d.title) setState(d);
      } catch { /* endpoint недоступен — блок скрыт */ }
    };
    load();
    const id = setInterval(load, 60000);
    return () => { alive = false; clearInterval(id); };
  }, [endpoint]);
  return state;
}

export default function Hobbies() {
  const now = Object.entries(hobbies.now) as [string, NowItem][];
  const active = now.filter(([, v]) => v.title);
  const spotify = useNowPlaying(hobbies.spotify.endpoint);

  return (
    <div className="container page hobbies">
      <Link to="/" className="back">← На главную</Link>
      <h1>Увлечения</h1>
      <p className="lead">Чем я занимаюсь вне работы: игры, книги, сериалы.</p>

      {spotify && (
        <section>
          <h2>Сейчас слушаю</h2>
          <div className="spotify-card">
            {spotify.art && <img className="sp-art" src={spotify.art} alt="Обложка" />}
            <span className="np-body">
              <span className="np-label mono">
                {spotify.playing ? <span className="live-dot" /> : <span className="live-dot off" />}
                {hobbies.spotify.label}
                {spotify.playing ? " сейчас" : " недавно"}
              </span>
              {spotify.url ? (
                <a href={spotify.url} target="_blank" rel="noreferrer" className="np-title">{spotify.title}</a>
              ) : (
                <span className="np-title">{spotify.title}</span>
              )}
              <span className="np-note">{spotify.artists}</span>
            </span>
          </div>
        </section>
      )}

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
