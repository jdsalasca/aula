import { useEffect, useState } from "react";
import { ARQUITECTURA } from "../data/contenido";

interface EjercicioCopia {
  n: number;
  tipo: string;
  dado: string;
  res: string;
  cuadro?: string;
  procedimiento: string[];
  /** true si es una conversión (no una operación). */
  esConversion: boolean;
  /** Subíndice de base para el enunciado de una conversión. */
  sub: string;
}

const CLAVE = "aula:copiados:arq";

const LISTA: EjercicioCopia[] = [
  ...ARQUITECTURA.conversiones.map((c) => ({
    n: c.n,
    tipo: c.tipo,
    dado: c.dado,
    res: c.res,
    procedimiento: c.procedimiento,
    esConversion: true,
    sub: c.tipo.startsWith("bin") ? "₂" : "₁₆",
  })),
  ...ARQUITECTURA.operaciones.map((o) => ({
    n: o.n,
    tipo: o.tipo,
    dado: o.dado,
    res: o.res,
    cuadro: o.cuadro,
    procedimiento: o.procedimiento,
    esConversion: false,
    sub: "",
  })),
].sort((a, b) => a.n - b.n);

/**
 * Modo copia: los 16 ejercicios en tarjetas grandes, con su procedimiento
 * completo, casillas para marcar los copiados y botón para imprimir/PDF.
 */
export default function Copiar() {
  const [copiados, setCopiados] = useState<Record<number, boolean>>({});

  useEffect(() => {
    try {
      const guardado = JSON.parse(localStorage.getItem(CLAVE) || "{}") as Record<string, boolean>;
      const inicial: Record<number, boolean> = {};
      for (const e of LISTA) inicial[e.n] = !!guardado[e.n];
      setCopiados(inicial);
    } catch {
      setCopiados({});
    }
  }, []);

  function alternar(n: number) {
    setCopiados((prev) => {
      const nuevo = { ...prev, [n]: !prev[n] };
      localStorage.setItem(CLAVE, JSON.stringify(nuevo));
      return nuevo;
    });
  }

  function limpiar() {
    setCopiados({});
    localStorage.removeItem(CLAVE);
  }

  const total = LISTA.length;
  const hechos = LISTA.filter((e) => copiados[e.n]).length;
  const pct = Math.round((hechos / total) * 100);

  return (
    <>
      <header className="pagehead no-print">
        <div className="pagehead__kicker">Modo copia · Arquitectura Tarea 3</div>
        <h1>Los 16 ejercicios para copiar a mano</h1>
        <p>
          Copia cada línea tal como aparece: la guía pide el procedimiento completo, con los acarreos y
          préstamos. Toca una casilla cuando lo tengas pasado al cuaderno. Con el botón imprimes o guardas
          esto en PDF.
        </p>
      </header>

      <div className="copiar__print-head">
        <h1>Arquitectura de Computadores · Tarea 3</h1>
        <p>Cuaderno de copia — 16 ejercicios con procedimiento completo</p>
        <p>Juan David Salas Camargo · 1049650019 · Grupo 202016893_20</p>
      </div>

      <div className="copiar__bar no-print">
        <div className="copiar__progreso">
          <div className="progress" aria-label="progreso de copiado">
            <div className="progress__bar" style={{ width: `${pct}%` }} />
          </div>
          <p className="checklist__meta">
            {hechos} de {total} copiados · {pct}%
          </p>
        </div>
        <div className="row">
          <button className="btn btn--teal" type="button" onClick={() => window.print()}>
            Imprimir / guardar PDF
          </button>
          <button className="btn btn--ghost btn--sm" type="button" onClick={limpiar}>
            Desmarcar todos
          </button>
        </div>
      </div>

      <div className="copiar">
        {LISTA.map((e) => (
          <article className={`copiar__item ${copiados[e.n] ? "is-done" : ""}`} key={e.n}>
            <div className="copiar__cabeza">
              <span className="copiar__num">{e.n}</span>
              <div className="copiar__titulos">
                <div className="copiar__tipo">{e.tipo}</div>
                <div className="copiar__enunciado">
                  {e.esConversion ? `${e.dado}${e.sub}` : e.dado}
                </div>
              </div>
              <span className="copiar__res">= {e.res}</span>
              <label className="copiar__check no-print">
                <input
                  type="checkbox"
                  checked={!!copiados[e.n]}
                  onChange={() => alternar(e.n)}
                />{" "}
                Copiado
              </label>
            </div>

            {e.cuadro && <pre className="copiar__cuadro">{e.cuadro}</pre>}

            <ol className="copiar__pasos">
              {e.procedimiento.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </>
  );
}
