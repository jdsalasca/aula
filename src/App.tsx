import { useEffect, useState } from "react";
import { HashRouter, NavLink, Route, Routes } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Calculo from "./pages/Calculo";
import Arquitectura from "./pages/Arquitectura";
import Algebra from "./pages/Algebra";
import Recursos from "./pages/Recursos";
import Documentos from "./pages/Documentos";
import Copiar from "./pages/Copiar";

type Tema = "papel" | "noche";

interface NavItem {
  to: string;
  label: string;
  sub: string;
}

interface NavGrupo {
  grupo: string;
  items: NavItem[];
}

const NAV: NavGrupo[] = [
  { grupo: "Panorama", items: [{ to: "/", label: "Inicio", sub: "Notas y pendientes" }] },
  {
    grupo: "Entregas",
    items: [
      { to: "/calculo", label: "Cálculo · Fase 3", sub: "Guion y GeoGebra" },
      { to: "/arquitectura", label: "Arquitectura · Tarea 3", sub: "Temas y ejercicios" },
      { to: "/copiar", label: "Cuaderno de copia", sub: "Los 16 a mano" },
    ],
  },
  { grupo: "Estudiar", items: [{ to: "/algebra", label: "Álgebra binaria", sub: "Guía paso a paso" }] },
  { grupo: "Jugar", items: [{ to: "/recursos", label: "Recursos", sub: "Quiz, convertidor y editor" }] },
  { grupo: "Leer", items: [{ to: "/docs", label: "Documentos", sub: "Markdown previsualizado" }] },
];

/** Armazón de la app: barra superior, navegación lateral y rutas. */
export default function App() {
  const [tema, setTema] = useState<Tema>(() => (localStorage.getItem("aula:tema") === "noche" ? "noche" : "papel"));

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
              className="btn btn--ghost btn--sm btn--oscuro"
              onClick={() => setTema(tema === "noche" ? "papel" : "noche")}
              title="Cambiar tema"
            >
              {tema === "noche" ? "Tema papel" : "Tema noche"}
            </button>
            <a
              className="btn btn--ghost btn--sm btn--oscuro"
              href="https://github.com/jdsalasca/aula"
              target="_blank"
              rel="noreferrer"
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
            <Route path="/copiar" element={<Copiar />} />
            <Route path="/algebra" element={<Algebra />} />
            <Route path="/recursos" element={<Recursos />} />
            <Route path="/docs" element={<Documentos />} />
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
