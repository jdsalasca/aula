import { CALCULO } from "../data/contenido.js";
import Card from "../components/Card.jsx";
import Checklist from "../components/Checklist.jsx";
import Badge from "../components/Badge.jsx";

export default function Calculo() {
  return (
    <>
      <header className="pagehead">
        <div className="pagehead__kicker">Cálculo Integral · 100411</div>
        <h1>{CALCULO.titulo}</h1>
        <p>
          {CALCULO.puntos} puntos · cierra {CALCULO.cierre}. Documento con los 4 problemas y sus enlaces de
          GeoGebra listo; falta el video del problema 2.
        </p>
      </header>

      <div className="grid grid--2">
        <Card title="El problema (literal E)" kicker={CALCULO.fuente} tone="teal">
          <p style={{ fontStyle: "italic" }}>{CALCULO.enunciado}</p>
          <div className="formula">
            I′(x) = e^(2x) · sen(3x){`\n`}I(0) = 0
          </div>
          <p style={{ fontSize: 13.5, color: "var(--aula-muted)" }}>
            Método: integración por partes, ∫u dv = u·v − ∫v·du. Se aplica dos veces y se despeja I.
          </p>
        </Card>

        <Card title="Estado de la entrega" kicker="Checklist" tone="accent">
          <Checklist items={CALCULO.checklist} prefix="calc" />
        </Card>
      </div>

      <Card title="Guion del video (4:50)" kicker="Paso a paso" tone="navy" className="card--tilt" style={{ marginTop: 20 }}>
        <table>
          <thead>
            <tr><th style={{ width: 90 }}>Tiempo</th><th style={{ width: 200 }}>Bloque</th><th>Qué dices</th></tr>
          </thead>
          <tbody>
            {CALCULO.pasos.map((p) => (
              <tr key={p.t}>
                <td><Badge tone="info">{p.t}</Badge></td>
                <td><strong>{p.titulo}</strong></td>
                <td>{p.dice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid grid--2" style={{ marginTop: 20 }}>
        <Card title="Enlaces de GeoGebra" kicker="Verificación" tone="teal">
          {CALCULO.geogebra.map((g) => (
            <p key={g.n} style={{ marginBottom: 8 }}>
              <strong>Problema {g.n} · {g.nombre}</strong>
              <br />
              <a href={g.url} target="_blank" rel="noreferrer" style={{ wordBreak: "break-all", fontSize: 12.5 }}>{g.url}</a>
            </p>
          ))}
        </Card>

        <Card title="Campus" kicker="Enlaces" tone="accent">
          <div className="row">
            {CALCULO.campus.map((c) => (
              <a key={c.nombre} className="btn btn--ghost btn--sm" href={c.url} target="_blank" rel="noreferrer">
                {c.nombre}
              </a>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
