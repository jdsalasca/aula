import type { Fuente } from "../data/tipos";

interface Props {
  fuentes: Fuente[];
}

/** Lista de fuentes bibliográficas con enlace a donde se puede consultar. */
export default function Fuentes({ fuentes }: Props) {
  return (
    <div className="fuentes">
      {fuentes.map((f, i) => (
        <div className="fuente" key={f.autores + f.anio}>
          <span className="fuente__icono" aria-hidden="true">{i + 1}</span>
          <div>
            <p className="fuente__autores">
              {f.autores} ({f.anio})
            </p>
            <p className="fuente__titulo">{f.titulo}</p>
            <p className="fuente__detalle">{f.detalle}</p>
            <a className="fuente__link" href={f.url} target="_blank" rel="noreferrer">
              {f.url}
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
