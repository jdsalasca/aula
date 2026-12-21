import { ARQUITECTURA } from "../data/contenido";
import Card from "../components/Card";
import Checklist from "../components/Checklist";
import Acordeon, { type ItemAcordeon } from "../components/Acordeon";
import Pasos from "../components/Pasos";
import Fuentes from "../components/Fuentes";

/** Mini diagrama: un nibble = cuatro bits = un dígito hexadecimal. */
function NibbleDemo() {
  const filas = [
    { bits: "1011", hex: "B" },
    { bits: "0111", hex: "7" },
  ];
  return (
    <div className="nibble" aria-label="Cada bloque de 4 bits es un dígito hexadecimal">
      {filas.map((f) => (
        <div className="nibble__row" key={f.bits}>
          {f.bits.split("").map((bit, i) => (
            <span className="nibble__bit" key={i}>{bit}</span>
          ))}
          <span className="nibble__eq">=</span>
          <span className="nibble__hex">{f.hex}</span>
        </div>
      ))}
      <p className="nibble__pie">1011 0111₂ = B7₁₆: cada nibble (4 bits) es un dígito hexadecimal.</p>
    </div>
  );
}

/** Página de Arquitectura Tarea 3: qué pide la guía, los 10 pasos, los temas y fuentes. */
export default function Arquitectura() {
  const { temas, pasosGuia, criterios, fuentes, conversiones, operaciones, checklist, campus } = ARQUITECTURA;

  /** Subíndice de la base del número de origen: binario o hexadecimal. */
  const sub = (tipo: string) => (tipo.startsWith("bin") ? "₂" : "₁₆");

  const itemsConversiones: ItemAcordeon[] = conversiones.map((c) => ({
    id: c.n,
    titulo: <><strong>{c.n}.</strong> {c.dado}{sub(c.tipo)}</>,
    etiqueta: c.tipo,
    contenido: (
      <div className="ejercicio">
        <div className="formula">
          {c.dado}{sub(c.tipo)} → <b>{c.res}</b>
        </div>
        <ol className="procedimiento">
          {c.procedimiento.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ol>
      </div>
    ),
  }));

  const itemsOperaciones: ItemAcordeon[] = operaciones.map((o) => ({
    id: o.n,
    titulo: <><strong>{o.n}.</strong> {o.dado}</>,
    etiqueta: o.tipo,
    contenido: (
      <div className="ejercicio">
        {o.cuadro && <pre className="formula cuadro">{o.cuadro}</pre>}
        <ol className="procedimiento">
          {o.procedimiento.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ol>
      </div>
    ),
  }));

  return (
    <>
      <header className="pagehead">
        <div className="pagehead__kicker">Arquitectura de Computadores · 202016893</div>
        <h1>{ARQUITECTURA.titulo}</h1>
        <p>
          {ARQUITECTURA.puntos} puntos · cierra {ARQUITECTURA.cierre}. Esta página explica qué pide la guía,
          paso a paso, con las fuentes enlazadas y los ejercicios resueltos.
        </p>
      </header>

      {/* ===== Qué pide la guía ===== */}
      <Card title="Qué pide la guía, en una frase" kicker="El producto" tone="accent">
        <p>{ARQUITECTURA.producto}</p>
        <div className="mapa" aria-label="Mapa del entregable">
          <div className="mapa__box">
            <b>1 · Presentación online</b>
            <span>PowerPoint, Canva o Genially · 5 temas · enlace público</span>
          </div>
          <span className="mapa__arrow" aria-hidden="true">→</span>
          <div className="mapa__box">
            <b>2 · Documento PDF</b>
            <span>Portada · introducción · objetivos · enlace · 5 conclusiones · APA 7</span>
          </div>
          <span className="mapa__arrow" aria-hidden="true">→</span>
          <div className="mapa__box">
            <b>3 · Entrega</b>
            <span>Subir el PDF a la actividad del campus</span>
          </div>
        </div>
        <p className="muted mapa__nota">
          En paralelo, en el foro: comparte tus avances y haz una retroalimentación a un compañero.
        </p>
        <div className="row">
          <a className="btn btn--sm" href={ARQUITECTURA.guiaPdf} target="_blank" rel="noreferrer">
            Ver guía oficial (PDF)
          </a>
          <a className="btn btn--ghost btn--sm" href={ARQUITECTURA.rubricaPdf} target="_blank" rel="noreferrer">
            Ver rúbrica (PDF)
          </a>
          <a className="btn btn--teal btn--sm" href="/docs/Cuaderno_de_copia_Arquitectura.pdf" target="_blank" rel="noreferrer">
            Cuaderno de copia (PDF)
          </a>
          <a className="btn btn--teal btn--sm" href="#/copiar">
            Cuaderno de copia (web)
          </a>
        </div>
      </Card>

      {/* ===== Cómo califican ===== */}
      <div className="grid grid--3 seccion">
        {criterios.map((c) => (
          <div className="stat" key={c.nombre}>
            <div className="stat__value">{c.pts} pts</div>
            <div className="stat__label">{c.nombre}</div>
            <p className="stat__desc">{c.descripcion}</p>
          </div>
        ))}
      </div>

      {/* ===== Los 10 pasos ===== */}
      <Card title="Los 10 pasos de la guía" kicker="Paso a paso" tone="navy" className="seccion">
        <p className="muted">
          Cada paso trae lo que dice la guía, lo que hay que hacer y la evidencia que queda.
        </p>
        <Pasos pasos={pasosGuia} />
      </Card>

      {/* ===== Los 5 temas explicados ===== */}
      <h2 className="seccion-titulo">Los 5 temas, explicados</h2>
      <div className="grid grid--2">
        {temas.map((t) => (
          <Card
            key={t.n}
            kicker={`Tema ${t.n}`}
            title={t.nombre}
            tone={t.n % 2 === 0 ? "teal" : "accent"}
          >
            <p className="tema__pide"><strong>La guía pide:</strong> {t.pide}</p>
            <ol className="tema__como">
              {t.como.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ol>
            {t.n === 1 && <NibbleDemo />}
            {t.n === 4 && (
              <div className="flujo-mini" aria-label="Interacción de los componentes">
                <span className="flujo-mini__box"><b>CPU</b><small>ejecuta</small></span>
                <span className="flujo-mini__arrow">↔</span>
                <span className="flujo-mini__box"><b>BUSES</b><small>transportan</small></span>
                <span className="flujo-mini__arrow">↔</span>
                <span className="flujo-mini__box"><b>MEMORIA</b><small>guarda</small></span>
                <span className="flujo-mini__arrow">↔</span>
                <span className="flujo-mini__box"><b>E/S</b><small>comunican</small></span>
              </div>
            )}
            <div className="formula"><b>Ejemplo:</b> {t.ejemplo}</div>
            <p className="muted">Lectura: {t.lectura}</p>
          </Card>
        ))}
      </div>

      {/* ===== Ejercicios ===== */}
      <h2 className="seccion-titulo">Los 16 ejercicios, con procedimiento completo</h2>
      <p className="muted">
        Abre cada uno: adentro está el cuadro de la operación y el paso a paso columna por columna
        (con acarreos y préstamos). Copia eso al papel tal cual y tómalo en foto.
      </p>
      <div className="grid grid--2">
        <Card title="Conversiones (8)" kicker="Tema 2 · a mano alzada" tone="teal">
          <Acordeon items={itemsConversiones} exclusivo />
        </Card>
        <Card title="Operaciones (8)" kicker="Tema 3 · a mano alzada" tone="teal">
          <Acordeon items={itemsOperaciones} exclusivo />
        </Card>
      </div>

      {/* ===== Fuentes ===== */}
      <Card title="Fuentes oficiales de la guía" kicker="Bibliografía + enlaces" tone="navy" className="seccion">
        <p className="muted">
          Estas son las seis referencias que asigna la guía. Los enlaces de la biblioteca virtual piden
          sesión de la UNAD; el OVI está en el repositorio público.
        </p>
        <Fuentes fuentes={fuentes} />
      </Card>

      {/* ===== Estado y campus ===== */}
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
