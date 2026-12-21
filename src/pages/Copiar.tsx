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

/** Hoja de orden: cómo se hace cada tipo de ejercicio, paso por paso. */
const ORDEN: { titulo: string; pasos: string[] }[] = [
  {
    titulo: "Binario → hexadecimal",
    pasos: [
      "Escribe el número binario.",
      "Sepáralo de derecha a izquierda en grupos de 4 bits.",
      "Si el primer grupo queda corto, complétalo con ceros a la izquierda.",
      "Cambia cada grupo por su dígito hexadecimal (0001=1 … 1111=F).",
      "Escribe el resultado con subíndice 16.",
    ],
  },
  {
    titulo: "Hexadecimal → binario",
    pasos: [
      "Escribe el número hexadecimal.",
      "Debajo de cada dígito escribe su bloque de 4 bits.",
      "Une los bloques de izquierda a derecha.",
      "Quita los ceros del comienzo.",
      "Escribe el resultado con subíndice 2.",
    ],
  },
  {
    titulo: "Suma (binaria o hexadecimal)",
    pasos: [
      "Alinea los dos números a la derecha.",
      "Empieza por la columna de la derecha y avanza hacia la izquierda.",
      "Suma la columna: si da menos que la base, escribe el resultado.",
      "Si da la base o más, escribe el resto y lleva 1 a la siguiente columna.",
      "En binario: 1+1=0 y llevo 1. En hex: si pasa de 15, resto 16 y llevo 1.",
      "Al final, si sobra un acarreo, escríbelo a la izquierda.",
    ],
  },
  {
    titulo: "Resta (binaria o hexadecimal)",
    pasos: [
      "Alinea los dos números a la derecha.",
      "Empieza por la columna de la derecha y avanza hacia la izquierda.",
      "Si el dígito de arriba es mayor o igual que el de abajo, resta directo.",
      "Si el de arriba es menor, pide prestado a la siguiente columna: suma la base arriba (2 o 16) y descuenta 1 en la siguiente.",
      "Escribe el resultado de cada columna.",
    ],
  },
];

const CLAVE = "aula:copiados:arq";

const CONVERSIONES: EjercicioCopia[] = ARQUITECTURA.conversiones
  .map((c) => ({
    n: c.n,
    tipo: c.tipo,
    dado: c.dado,
    res: c.res,
    procedimiento: c.procedimiento,
    esConversion: true,
    sub: c.tipo.startsWith("bin") ? "₂" : "₁₆",
  }))
  .sort((a, b) => a.n - b.n);

const OPERACIONES: EjercicioCopia[] = ARQUITECTURA.operaciones
  .map((o) => ({
    n: o.n,
    tipo: o.tipo,
    dado: o.dado,
    res: o.res,
    cuadro: o.cuadro,
    procedimiento: o.procedimiento,
    esConversion: false,
    sub: "",
  }))
  .sort((a, b) => a.n - b.n);

const LISTA = [...CONVERSIONES, ...OPERACIONES];

interface ItemProps {
  e: EjercicioCopia;
  copiado: boolean;
  onToggle: () => void;
}

function Item({ e, copiado, onToggle }: ItemProps) {
  return (
    <article className={`copiar__item ${copiado ? "is-done" : ""}`}>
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
          <input type="checkbox" checked={copiado} onChange={onToggle} /> Copiado
        </label>
      </div>

      {e.cuadro && <pre className="copiar__cuadro">{e.cuadro}</pre>}

      <ol className="copiar__pasos">
        {e.procedimiento.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ol>
    </article>
  );
}

/**
 * Modo copia: los 16 ejercicios en tarjetas grandes, agrupados en el orden
 * normal (conversiones 1–8 y operaciones 9–16), con una hoja de orden arriba,
 * casillas para marcar los copiados y botón para imprimir/PDF.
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
          préstamos. Primero la chuleta de orden; después los ejercicios del 1 al 16. Toca una casilla
          cuando lo tengas pasado al cuaderno.
        </p>
        <p className="muted">
          El número pequeño de abajo es la <strong>base</strong>: ₂ = binario, ₁₆ = hexadecimal. El 16 de
          16B₁₆ no es un número; es la etiqueta de la base.
        </p>
      </header>

      <div className="copiar__print-head">
        <h1>Arquitectura de Computadores · Tarea 3</h1>
        <p>Cuaderno de copia — 16 ejercicios con procedimiento completo</p>
        <p>Juan David Salas Camargo · 1049650019 · Grupo 202016893_20</p>
        <p>El subíndice indica la base: ₂ = binario · ₁₆ = hexadecimal</p>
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

      <h2 className="seccion-titulo">El orden de los pasos, según el tipo</h2>
      <p className="muted">
        Copia esta chuleta primero. Los ejercicios 1 a 8 son conversiones y los 9 a 16 son operaciones.
      </p>
      <div className="orden-grid">
        {ORDEN.map((o, i) => (
          <div className="orden-card" key={o.titulo}>
            <h3>
              {i + 1}. {o.titulo}
            </h3>
            <ol>
              {o.pasos.map((p, j) => (
                <li key={j}>{p}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <h2 className="seccion-titulo">Conversiones · ejercicios 1 a 8</h2>
      <p className="muted">
        Primero binario → hexadecimal (1–4); después hexadecimal → binario (5–8).
      </p>
      <div className="copiar">
        {CONVERSIONES.map((e) => (
          <Item key={e.n} e={e} copiado={!!copiados[e.n]} onToggle={() => alternar(e.n)} />
        ))}
      </div>

      <h2 className="seccion-titulo">Operaciones · ejercicios 9 a 16</h2>
      <p className="muted">
        Primero sumas binarias (9–10); después restas binarias (11–12); luego sumas hexadecimales
        (13–14) y por último restas hexadecimales (15–16).
      </p>
      <div className="copiar">
        {OPERACIONES.map((e) => (
          <Item key={e.n} e={e} copiado={!!copiados[e.n]} onToggle={() => alternar(e.n)} />
        ))}
      </div>
    </>
  );
}
