import { useMemo, useState } from "react";
import { DOCUMENTOS } from "../content";
import { resumen, quitarPrimerTitulo } from "../lib/markdown";
import Card from "../components/Card";
import Markdown from "../components/Markdown";
import Badge from "../components/Badge";

/**
 * Página de documentación: lista los Markdown de `src/content` y los
 * previsualiza con el parser, mostrando también los enlaces detectados.
 */
export default function Documentos() {
  const [sel, setSel] = useState<string>(DOCUMENTOS[0].id);
  const doc = DOCUMENTOS.find((d) => d.id === sel) ?? DOCUMENTOS[0];
  const info = useMemo(() => resumen(doc.md, doc.titulo), [doc]);

  return (
    <>
      <header className="pagehead">
        <div className="pagehead__kicker">Documentos · Markdown</div>
        <h1>Guiones, foros y guías</h1>
        <p>
          Todo lo que escribimos en Markdown se previsualiza aquí con el parser de Aula: títulos, tablas,
          bloques de código y enlaces extraídos automáticamente.
        </p>
      </header>

      <div className="docs">
        <aside className="docs__lista" aria-label="Documentos">
          {DOCUMENTOS.map((d) => (
            <button
              key={d.id}
              className={`docs__item ${d.id === sel ? "is-active" : ""}`}
              onClick={() => setSel(d.id)}
              type="button"
            >
              <span className="docs__materia">{d.materia}</span>
              <span className="docs__titulo">{d.titulo}</span>
              <span className="docs__desc">{d.descripcion}</span>
            </button>
          ))}
        </aside>

        <div className="docs__vista">
          <Card
            title={info.titulo}
            kicker={`${doc.materia} · ${info.palabras} palabras`}
            tone="navy"
            right={<Badge tone="info">{info.enlaces.length} enlaces</Badge>}
          >
            <Markdown fuente={quitarPrimerTitulo(doc.md)} />
          </Card>

          {info.enlaces.length > 0 && (
            <Card title="Enlaces detectados" kicker="Parser" tone="teal" className="seccion-corta">
              <ul className="docs__enlaces">
                {info.enlaces.map((e, i) => (
                  <li key={i}>
                    <a href={e.url} target="_blank" rel="noreferrer">{e.texto}</a>
                    <code>{e.url}</code>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
