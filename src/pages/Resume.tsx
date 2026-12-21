import resume from "../data/resume.json";

export default function Resume() {
  const c = resume.contacts;
  return (
    <div className="container page resume">
      <h1>{resume.name}</h1>
      <div className="meta mono">
        <span>{resume.title}</span>
        <span>{resume.location}</span>
        <span>{resume.relocation}</span>
      </div>
      <p className="lead" style={{ maxWidth: "70ch" }}>{resume.summary}</p>

      <button className="btn" onClick={() => window.print()}>Печать из браузера</button>
      <a className="btn" href="/resume.pdf" download style={{ marginLeft: "0.8rem" }}>Скачать PDF (файл)</a>

      <h2>Ключевые навыки</h2>
      <div className="skill-cats">
        {resume.skills.map((s) => (
          <div key={s.cat} className="skill-cat">
            <p className="k mono">{s.cat}</p>
            <ul>
              {s.items.split(";").map((item, j) => (
                <li key={j}>{item.trim()}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2>Опыт работы</h2>
      {resume.experience.map((e, i) => (
        <div key={i} className="job">
          <p className="mono muted">{e.company}</p>
          <p className="job-title">
            {e.position} <span className="mono muted">· {e.period}</span>
          </p>
          <ul className="resume-points">
            {e.points.map((pt, j) => <li key={j}>{pt}</li>)}
          </ul>
        </div>
      ))}

      <h2>Образование</h2>
      <ul className="resume-list">
        {resume.education.map((ed) => (
          <li key={ed.institution}>
            <strong>{ed.institution}</strong> — {ed.specialty}, {ed.year}
          </li>
        ))}
      </ul>

      <h2>Языки</h2>
      <ul className="resume-list">
        {resume.languages.map((l) => (
          <li key={l.name}><strong>{l.name}</strong> — {l.level}</li>
        ))}
      </ul>

      <h2>Дополнительно</h2>
      <ul className="resume-list">
        {resume.extra.map((x) => <li key={x}>{x}</li>)}
      </ul>

      <h2>Контакты</h2>
      <ul className="resume-list">
        <li>email: <a href={"mailto:" + c.email}>{c.email}</a></li>
        <li>Telegram: <a href={"https://t.me/" + c.telegram} target="_blank" rel="noreferrer">@{c.telegram}</a></li>
        <li>LinkedIn: <a href={"https://linkedin.com/in/" + c.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/{c.linkedin}</a></li>
        <li>GitHub: <a href={"https://github.com/" + c.github} target="_blank" rel="noreferrer">{c.github}</a></li>
      </ul>
    </div>
  );
}
