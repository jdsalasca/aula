import { useEffect, useState } from "react";
import type { ItemCheck } from "../data/tipos";

interface Props {
  items: ItemCheck[];
  /** Prefijo de la clave en localStorage para no mezclar listas. */
  prefix: string;
}

/** Lista de tareas con estado guardado en el navegador y barra de progreso. */
export default function Checklist({ items, prefix }: Props) {
  const clave = (id: string) => `aula:${prefix}:${id}`;
  const [marcas, setMarcas] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const inicial: Record<string, boolean> = {};
    for (const it of items) inicial[it.id] = localStorage.getItem(clave(it.id)) === "1";
    setMarcas(inicial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefix, items.length]);

  function alternar(id: string) {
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
      <p className="checklist__meta">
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
