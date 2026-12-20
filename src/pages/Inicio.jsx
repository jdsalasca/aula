import { MATERIAS, PENDIENTES_DICIEMBRE, CIERRE } from "../data/contenido.js";
import Card from "../components/Card.jsx";
import Badge from "../components/Badge.jsx";
import CuentaAtras from "../components/CuentaAtras.jsx";

export default function Inicio() {
  return (
    <>
      <header className="pagehead">
        <div className="pagehead__kicker">Semestre 2026-2</div>
        <h1>Todo el semestre, de un vistazo</h1>
        <p>
          Siete materias activas. Lo que está calificado, lo que falta y cuándo cierra. Cierre de las
          entregas abiertas: <strong>lunes 21 de diciembre · 23:55</strong> (<CuentaAtras fecha={CIERRE} />).
        </p>
      </header>

      <Card title="Materias y notas" kicker="Libro de calificaciones" tone="navy">
        <div className="grid grid--2">
          {MATERIAS.map((m) => (
            <div key={m.nombre} className="row" style={{ justifyContent: "space-between", borderBottom: "1px dashed var(--aula-line)", paddingBottom: 8 }}>
              <div>
                <strong>{m.nombre}</strong>
                <div style={{ fontSize: 12.5, color: "var(--aula-muted)" }}>{m.pend}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="materia__nota">{m.nota} <span style={{ fontSize: 13, color: "var(--aula-muted)" }}>/ 500</span></div>
                <Badge tone={m.estado === "ok" ? "ok" : undefined}>{m.pct}%</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid--2" style={{ marginTop: 20 }}>
        <Card title="Pendientes que cierran en diciembre" kicker="Prioridad" tone="accent">
          <table>
            <thead>
              <tr><th>Cierre</th><th>Materia</th><th>Entrega</th><th>Pts</th></tr>
            </thead>
            <tbody>
              {PENDIENTES_DICIEMBRE.map((p) => (
                <tr key={p.materia + p.entrega}>
                  <td>{p.fecha}</td>
                  <td>{p.materia}</td>
                  <td>{p.entrega}</td>
                  <td>{p.pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ fontSize: 13.5, color: "var(--aula-muted)" }}>
            El resto de entregas (Inglés Task 4, Fases 4, Tareas 4 y 5…) se corre a enero y febrero de 2027.
          </p>
        </Card>

        <Card title="Lo que necesito de ti" kicker="Bloqueo" tone="teal">
          <ol style={{ margin: 0, paddingLeft: 20, fontSize: 14.5 }}>
            <li><strong>El enlace del video de Cálculo</strong> (YouTube, «no listado»).</li>
            <li><strong>Las fotos</strong> de los 16 ejercicios de Arquitectura a mano alzada.</li>
            <li><strong>El enlace público de la presentación</strong> de Arquitectura.</li>
          </ol>
          <p style={{ fontSize: 13.5, color: "var(--aula-muted)", marginTop: 10 }}>
            Con esos tres datos se regeneran los PDF y quedan listos para subir.
          </p>
        </Card>
      </div>
    </>
  );
}
