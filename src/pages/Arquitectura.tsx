import { ARQUITECTURA } from "../data/contenido";
import Card from "../components/Card";
import Checklist from "../components/Checklist";
import Badge from "../components/Badge";
import Acordeon, { type ItemAcordeon } from "../components/Acordeon";

/** Página de Arquitectura Tarea 3: temas, 16 ejercicios y checklist. */
export default function Arquitectura() {
  const { temas, conversiones, operaciones, checklist, campus } = ARQUITECTURA;

  const itemsConversiones: ItemAcordeon[] = conversiones.map((c) => ({
    id: c.n,
    titulo: <><strong>{c.n}.</strong> {c.dado}</>,
    etiqueta: c.tipo,
    contenido: (
      <div className="formula">
        {c.pasos} = <b>{c.res}</b>
      </div>
    ),
  }));

  const itemsOperaciones: ItemAcordeon[] = operaciones.map((o) => ({
    id: o.n,
    titulo: <><strong>{o.n}.</strong> {o.dado}</>,
    etiqueta: o.tipo,
    contenido: (
      <div className="formula">
        = <b>{o.res}</b> = {o.dec}₁₀
      </div>
    ),
  }));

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
            <div key={t.n} className="tema">
              <Badge tone="info">Tema {t.n}</Badge>{" "}
              <strong>{t.nombre}</strong>
              <p className="muted">{t.resumen}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid--2 seccion">
        <Card title="Conversiones (8)" kicker="Tema 2 · a mano alzada" tone="teal">
          <Acordeon items={itemsConversiones} exclusivo />
        </Card>

        <Card title="Operaciones (8)" kicker="Tema 3 · a mano alzada" tone="teal">
          <Acordeon items={itemsOperaciones} exclusivo />
        </Card>
      </div>

      <div className="grid grid--2 seccion">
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
          <p className="muted seccion-corta">
            En el foro de la Tarea 3 solo hay mensajes del tutor y tuyos: si no hay compañeros que retroalimentar,
            avísale al tutor.
          </p>
        </Card>
      </div>
    </>
  );
}
