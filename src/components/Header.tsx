import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV = [
  { to: "/", anchor: "", label: "Главная" },
  { to: "/#projects", anchor: "#projects", label: "Проекты" },
  { to: "/#about", anchor: "#about", label: "Обо мне" },
  { to: "/resume", anchor: "", label: "Резюме" },
  { to: "/hobbies", anchor: "", label: "Увлечения" },
  { to: "/#contact", anchor: "#contact", label: "Контакты" },
];

function toggleTheme() {
  const cur = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { pathname } = useLocation();

  // подсветка активной секции при скролле (только на главной)
  useEffect(() => {
    if (pathname !== "/") { setActive(""); return; }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive("#" + e.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    for (const id of ["projects", "about", "contact"]) {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, [pathname]);

  return (
    <header className="header">
      <div className="header-inner">
        <nav className={"nav" + (open ? " open" : "")}>
          {NAV.map((n) => {
            const isActive = n.anchor ? active === n.anchor : pathname === n.to;
            return (
              <Link
                key={n.label}
                to={n.to}
                className={isActive ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            );
          })}
          <button className="theme-btn" onClick={toggleTheme} aria-label="Переключить тему">◐</button>
        </nav>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Меню">☰</button>
      </div>
    </header>
  );
}
