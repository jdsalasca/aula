import type { PasoGuia } from "../data/tipos";

interface Props {
  pasos: PasoGuia[];
}

/**
 * Lista numerada de pasos de una guía: número, título, cita textual,
 * qué hacer y la evidencia que deja cada paso.
 */
export default function Pasos({ pasos }: Props) {
  return (
    <ol className="pasos">
      {pasos.map((p) => (
        <li className="paso" key={p.n}>
          <span className="paso__num">{p.n}</span>
          <div className="paso__cuerpo">
            <h4 className="paso__titulo">{p.titulo}</h4>
            {p.cita && <blockquote className="paso__cita">«{p.cita}»</blockquote>}
            <p className="paso__hacer">{p.hacer}</p>
            {p.evidencia && <span className="paso__evidencia">Evidencia · {p.evidencia}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
