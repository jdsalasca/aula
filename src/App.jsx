import { useEffect, useState } from "react";
import { HashRouter, NavLink, Route, Routes } from "react-router-dom";
import Inicio from "./pages/Inicio.jsx";
import Calculo from "./pages/Calculo.jsx";
import Arquitectura from "./pages/Arquitectura.jsx";
import Algebra from "./pages/Algebra.jsx";
import Recursos from "./pages/Recursos.jsx";

const NAV = [
  {
    grupo: "Panorama",
    items: [{ to: "/", label: "Inicio", sub: "Notas y pendientes" }],
  },
  {
    grupo: "Entregas",
    items: [
      { to: "/calculo", label: "Cálculo · Fase 3", sub: "Guion y GeoGebra" },
      { to: "/arquitectura", label: "Arquitectura · Tarea 3", sub: "Temas y ejercicios" },
    ],
  },
  {
    grupo: "Estudiar",
    items: [{ to: "/algebra", label: "Álgebra binaria", sub: "Guía paso a paso" }],
  },
  {
    grupo: "Jugar",
    items: [{ to: "/recursos", label: "Recursos", sub: "Quiz, convertidor y editor" }],
  },
];

export default function App() {
  const [tema, setTema] = useState(() => localStorage.getItem("aula:tema") || "papel");

  useEffect(() => {
    if (tema === "noche") document.documentElement.dataset.theme = "noche";
    else delete document.documentElement.dataset.theme;
    localStorage.setItem("aula:tema", tema);
  }, [tema]);

  return (
    <HashRouter>
      <div className="app">
        <header className="topbar">
          <a className="topbar__logo" href="#/">
            Au<em>la</em>
          </a>
          <p className="topbar__sub">Semestre 2026-2 · contenido interactivo</p>
          <div className="topbar__actions">
            <button
              className="btn btn--ghost btn--sm"
              onClick={() => setTema(tema === "noche" ? "papel" : "noche")}
              title="Cambiar tema"
              style={{ color: "#fff", borderColor: "rgba(255,255,255,.35)" }}
            >
              {tema === "noche" ? "Tema papel" : "Tema noche"}
            </button>
            <a
              className="btn btn--ghost btn--sm"
              href="https://github.com/jdsalasca/aula"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#fff", borderColor: "rgba(255,255,255,.35)" }}
            >
              GitHub
            </a>
          </div>
        </header>

        <nav className="sidebar" aria-label="Navegación principal">
          {NAV.map((g) => (
            <div className="sidebar__group" key={g.grupo}>
              <p className="sidebar__label">{g.grupo}</p>
              <div>
                {g.items.map((it) => (
                  <NavLink
                    key={it.to}
                    to={it.to}
                    end={it.to === "/"}
                    className={({ isActive }) => `sidebar__link ${isActive ? "active" : ""}`}
                  >
                    {it.label}
                    <small>{it.sub}</small>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <main className="main">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/calculo" element={<Calculo />} />
            <Route path="/arquitectura" element={<Arquitectura />} />
            <Route path="/algebra" element={<Algebra />} />
            <Route path="/recursos" element={<Recursos />} />
          </Routes>

          <footer className="footer">
            <span>Aula · contenido 2026-2 · Juan David Salas Camargo</span>
            <span>
              <a href="https://github.com/jdsalasca/aula" target="_blank" rel="noreferrer">github.com/jdsalasca/aula</a>
            </span>
          </footer>
        </main>
      </div>
    </HashRouter>
  );
}
