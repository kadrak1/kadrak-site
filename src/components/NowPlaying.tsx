import { useEffect, useState } from "react";

type SpState = { fetched: number; playing: boolean; title: string; artists: string; art: string; url: string };
const ENDPOINT = "https://nowplaying.kadrak.ru/now-playing";

export default function NowPlaying() {
  const [s, setS] = useState<SpState | null>(null);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const r = await fetch(ENDPOINT);
        const d = await r.json();
        if (alive && d.title) setS(d);
      } catch { /* endpoint недоступен — строка скрыта */ }
    };
    load();
    const id = setInterval(load, 60000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  if (!s) return null;
  const label = (
    <>
      <strong>{s.title}</strong>
      <span className="np-sep"> — </span>
      {s.artists}
    </>
  );
  return (
    <div className="np-line">
      {s.art && <img className="np-art" src={s.art} alt="" />}
      <span className={s.playing ? "live-dot" : "live-dot off"} title={s.playing ? "играет сейчас" : "последнее прослушанное"} />
      {s.url ? (
        <a href={s.url} target="_blank" rel="noreferrer" className="np-link">{label}</a>
      ) : (
        <span className="np-link">{label}</span>
      )}
      {!s.playing && <span className="mono muted np-state">последнее прослушанное</span>}
    </div>
  );
}
