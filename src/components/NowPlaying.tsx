import { useEffect, useState } from "react";

type SpState = { fetched: number; playing: boolean; title: string; artists: string; art: string; url: string };
const ENDPOINT = "https://nowplaying.kadrak.ru/now-playing";

function SpotifyIcon() {
  return (
    <svg className="np-spotify" width="20" height="20" viewBox="0 0 168 168" aria-hidden="true">
      <circle cx="84" cy="84" r="84" fill="#1DB954" />
      <path fill="#fff" d="M126.6 70.2c-25.4-7.6-53.2-4.4-74.4 9.3-2.9 1.9-3.7 5.8-1.8 8.7 1.9 2.9 5.8 3.7 8.7 1.8 18.5-12 42.9-14.7 64.7-8.2 3.4 1 7-0.9 8-4.3 1-3.4-0.9-7-4.3-8zm-5.5 21.7c-21.8-6.7-45.1-3.5-63.1 8.3-2.6 1.7-3.4 5.2-1.7 7.9 1.7 2.6 5.2 3.4 7.9 1.7 15.2-9.8 34.9-12.5 53.4-6.9 3 0.9 6.2-0.8 7.1-3.8 0.9-3-0.8-6.2-3.8-7.1zm-6.2 21.9c-17.9-5.3-37.5-3.4-53 5.2-2.4 1.3-3.3 4.4-2 6.8 1.3 2.4 4.4 3.3 6.8 2 13.1-7.2 29.9-8.9 45.3-4.3 2.7 0.8 5.5-0.7 6.3-3.4 0.8-2.7-0.7-5.5-3.4-6.3z" />
    </svg>
  );
}

function Equalizer({ playing }: { playing: boolean }) {
  return (
    <span className={"eq" + (playing ? " playing" : " paused")} title={playing ? "играет сейчас" : "последнее прослушанное"}>
      <i /><i /><i /><i />
    </span>
  );
}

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
      <Equalizer playing={s.playing} />
      {s.url ? (
        <a href={s.url} target="_blank" rel="noreferrer" className="np-link">{label}</a>
      ) : (
        <span className="np-link">{label}</span>
      )}
    </div>
  );
}
