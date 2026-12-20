import { ARQUITECTURA } from "../data/contenido.js";
import Card from "../components/Card.jsx";
import Checklist from "../components/Checklist.jsx";
import Badge from "../components/Badge.jsx";

export default function Arquitectura() {
  const { temas, conversiones, operaciones, checklist, campus } = ARQUITECTURA;
  return (
    <>
      <header className="pagehead">
        <div className="pagehead__kicker">Arquitectura de Computadores · 202016893</div>
        <h1>{ARQUITECTURA.titulo}</h1>
        <p>
          {ARQUITECTURA.puntos} puntos · cierra {ARQUITECTURA.cierre}. Producto: presentación online con 5 temas
          + PDF con enlace público, introducción, objetivos, conclusiones y referencias.
        </p>
      </header>

      <Card title="Los cinco temas" kicker="Qué debe tener la presentación" tone="accent">
        <div className="grid grid--2">
          {temas.map((t) => (
            <div key={t.n}>
              <Badge tone="info">Tema {t.n}</Badge>{" "}
              <strong>{t.nombre}</strong>
              <p style={{ fontSize: 13.5, color: "var(--aula-muted)", margin: "4px 0 12px" }}>{t.resumen}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid--2" style={{ marginTop: 20 }}>
        <Card title="Conversiones (8)" kicker="Tema 2 · a mano alzada" tone="teal">
          {conversiones.map((c) => (
            <details key={c.n} style={{ marginBottom: 6 }}>
              <summary style={{ cursor: "pointer" }}><strong>{c.n}. {c.dado}</strong> <span style={{ color: "var(--aula-muted)", fontSize: 12 }}>({c.tipo})</span></summary>
              <div className="formula" style={{ margin: "8px 0 0" }}>{c.pasos} = <b>{c.res}</b></div>
            </details>
          ))}
        </Card>

        <Card title="Operaciones (8)" kicker="Tema 3 · a mano alzada" tone="teal">
          {operaciones.map((o) => (
            <details key={o.n} style={{ marginBottom: 6 }}>
              <summary style={{ cursor: "pointer" }}><strong>{o.n}. {o.dado}</strong> <span style={{ color: "var(--aula-muted)", fontSize: 12 }}>({o.tipo})</span></summary>
              <div className="formula" style={{ margin: "8px 0 0" }}>= <b>{o.res}</b> = {o.dec}₁₀</div>
            </details>
          ))}
        </Card>
      </div>

      <div className="grid grid--2" style={{ marginTop: 20 }}>
        <Card title="Estado de la entrega" kicker="Checklist" tone="accent">
          <Checklist items={checklist} prefix="arq" />
        </Card>

        <Card title="Campus" kicker="Enlaces" tone="navy">
          <div className="row">
            {campus.map((c) => (
              <a key={c.nombre} className="btn btn--ghost btn--sm" href={c.url} target="_blank" rel="noreferrer">
                {c.nombre}
              </a>
            ))}
          </div>
          <p style={{ fontSize: 13.5, color: "var(--aula-muted)", marginTop: 10 }}>
            En el foro de la Tarea 3 solo hay mensajes del tutor y tuyos: si no hay compañeros que retroalimentar,
            avísale al tutor.
          </p>
        </Card>
      </div>
    </>
  );
}
