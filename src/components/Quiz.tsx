import { useState } from "react";
import type { Pregunta } from "../data/tipos";

interface Props {
  preguntas: Pregunta[];
}

/** Quiz de opción múltiple con corrección inmediata. */
export default function Quiz({ preguntas }: Props) {
  const [respuestas, setRespuestas] = useState<Record<number, number>>({});

  function responder(i: number, j: number) {
    if (respuestas[i] !== undefined) return;
    setRespuestas((r) => ({ ...r, [i]: j }));
  }

  const contestadas = Object.keys(respuestas).length;
  const aciertos = Object.entries(respuestas).filter(([i, j]) => preguntas[Number(i)].ok === j).length;

  return (
    <div className="quiz">
      {preguntas.map((p, i) => {
        const elegida = respuestas[i];
        return (
          <div className="quiz__q" key={i}>
            <p className="quiz__texto">
              {i + 1}. {p.q}
            </p>
            <div className="quiz__opts">
              {p.opts.map((o, j) => {
                let clase = "quiz__opt";
                if (elegida !== undefined) {
                  if (j === p.ok) clase += " ok";
                  else if (j === elegida) clase += " mal";
                }
                return (
                  <button key={j} className={clase} onClick={() => responder(i, j)} disabled={elegida !== undefined}>
                    {o}
                  </button>
                );
              })}
            </div>
            {elegida !== undefined && <p className="quiz__why">{p.why}</p>}
          </div>
        );
      })}

      <div className="row quiz__pie">
        <span className="quiz__meta">
          {contestadas} de {preguntas.length} contestadas · {aciertos} correctas
        </span>
        <button className="btn btn--ghost btn--sm" onClick={() => setRespuestas({})}>
          Reiniciar
        </button>
      </div>
    </div>
  );
}
