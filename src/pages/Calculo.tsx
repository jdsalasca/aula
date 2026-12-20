import { CALCULO } from "../data/contenido";
import Card from "../components/Card";
import Checklist from "../components/Checklist";
import Badge from "../components/Badge";

/** Página de Cálculo Fase 3: enunciado, guion, GeoGebra y checklist. */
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
          <p className="cita">{CALCULO.enunciado}</p>
          <div className="formula">
            I′(x) = e^(2x) · sen(3x){"\n"}I(0) = 0
          </div>
          <p className="muted">
            Método: integración por partes, ∫u dv = u·v − ∫v·du. Se aplica dos veces y se despeja I.
          </p>
        </Card>

        <Card title="Estado de la entrega" kicker="Checklist" tone="accent">
          <Checklist items={CALCULO.checklist} prefix="calc" />
        </Card>
      </div>

      <Card title="Guion del video (4:50)" kicker="Paso a paso" tone="navy" className="seccion">
        <table>
          <thead>
            <tr><th className="col-tiempo">Tiempo</th><th className="col-bloque">Bloque</th><th>Qué dices</th></tr>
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

      <div className="grid grid--2 seccion">
        <Card title="Enlaces de GeoGebra" kicker="Verificación" tone="teal">
          {CALCULO.geogebra.map((g) => (
            <p key={g.n} className="geo-fila">
              <strong>Problema {g.n} · {g.nombre}</strong>
              <br />
              <a className="geo-url" href={g.url} target="_blank" rel="noreferrer">{g.url}</a>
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
