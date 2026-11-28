"use client";

import { useEffect, useState } from "react";
import Portrait from "./Portrait";

const links = [
  ["about", "About"],
  ["education", "Education"],
  ["experience", "Experience"],
  ["credentials", "Certifications"],
  ["skills", "Expertise"],
  ["contact", "Contact ↗"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const scheme = window.matchMedia("(prefers-color-scheme: light)");
    const sync = () => setLight((document.documentElement.dataset.theme ?? (scheme.matches ? "light" : "dark")) === "light");
    const close = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    sync();
    scheme.addEventListener("change", sync);
    window.addEventListener("keydown", close);
    return () => {
      scheme.removeEventListener("change", sync);
      window.removeEventListener("keydown", close);
    };
  }, []);

  function toggleTheme() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    setLight(!light);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {}
  }

  return (
    <header>
      <nav className="wrap" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <Portrait className="mark" small /> TEETHU<span className="muted">.DEV</span>
        </a>
        <div id="links" className={`links${open ? " open" : ""}`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={id === "contact" ? "nav-cta" : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <div className="nav-controls">
          <button className="theme-toggle" type="button" aria-label="Light mode" aria-pressed={light} onClick={toggleTheme}>
            <span aria-hidden="true">{light ? "☀" : "☾"}</span>
          </button>
          <button id="menu" type="button" aria-label="Toggle navigation" aria-controls="links" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? "×" : "☰"}
          </button>
        </div>
      </nav>
    </header>
  );
}
