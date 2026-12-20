import { useState, type ReactNode } from "react";

export interface ItemAcordeon {
  id: string | number;
  titulo: ReactNode;
  etiqueta?: string;
  contenido: ReactNode;
}

interface Props {
  items: ItemAcordeon[];
  /** Si es true, solo un elemento puede estar abierto a la vez. */
  exclusivo?: boolean;
}

/**
 * Acordeón accesible: cada fila es un botón con `aria-expanded`.
 * Reemplaza el `<details>` nativo para mantener el mismo estilo en toda la app.
 */
export default function Acordeon({ items, exclusivo = false }: Props) {
  const [abiertos, setAbiertos] = useState<Set<string | number>>(new Set());

  function alternar(id: string | number) {
    setAbiertos((prev) => {
      const nuevo = exclusivo ? new Set<string | number>() : new Set(prev);
      if (prev.has(id)) nuevo.delete(id);
      else nuevo.add(id);
      return nuevo;
    });
  }

  return (
    <div className="acordeon">
      {items.map((it) => {
        const abierto = abiertos.has(it.id);
        return (
          <div className={`acordeon__item ${abierto ? "is-open" : ""}`} key={it.id}>
            <button
              type="button"
              className="acordeon__head"
              aria-expanded={abierto}
              onClick={() => alternar(it.id)}
            >
              <span className="acordeon__titulo">{it.titulo}</span>
              {it.etiqueta && <span className="acordeon__etiqueta">{it.etiqueta}</span>}
              <span className="acordeon__chevron" aria-hidden="true">
                ▾
              </span>
            </button>
            {abierto && <div className="acordeon__body">{it.contenido}</div>}
          </div>
        );
      })}
    </div>
  );
}
