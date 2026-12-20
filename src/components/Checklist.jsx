import { useEffect, useState } from "react";

// Lista de tareas con estado guardado en el navegador.
export default function Checklist({ items, prefix }) {
  const clave = (id) => `aula:${prefix}:${id}`;
  const [marcas, setMarcas] = useState({});

  useEffect(() => {
    const inicial = {};
    for (const it of items) inicial[it.id] = localStorage.getItem(clave(it.id)) === "1";
    setMarcas(inicial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefix, items.length]);

  function alternar(id) {
    setMarcas((m) => {
      const n = { ...m, [id]: !m[id] };
      localStorage.setItem(clave(id), n[id] ? "1" : "0");
      return n;
    });
  }

  const hechos = Object.values(marcas).filter(Boolean).length;
  const pct = items.length ? Math.round((hechos / items.length) * 100) : 0;

  return (
    <>
      <div className="progress" aria-label="progreso">
        <div className="progress__bar" style={{ width: `${pct}%` }} />
      </div>
      <p style={{ fontSize: 12.5, color: "var(--aula-muted)", margin: "6px 0 10px" }}>
        {hechos} de {items.length} · {pct}%
      </p>
      <ul className="checklist">
        {items.map((it) => (
          <li key={it.id}>
            <input
              type="checkbox"
              id={`${prefix}-${it.id}`}
              checked={!!marcas[it.id]}
              onChange={() => alternar(it.id)}
            />
            <label htmlFor={`${prefix}-${it.id}`} className={marcas[it.id] ? "hecho" : ""}>
              {it.texto}
              {it.pista && <small>{it.pista}</small>}
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
