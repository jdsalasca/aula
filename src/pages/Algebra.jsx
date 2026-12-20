import Card from "../components/Card.jsx";
import Convertidor from "../components/Convertidor.jsx";

export function TablaEquivalencias() {
  const filas = Array.from({ length: 8 }, (_, i) => i);
  return (
    <table>
      <thead>
        <tr><th>Hex</th><th>Dec</th><th>Binario</th><th>Hex</th><th>Dec</th><th>Binario</th></tr>
      </thead>
      <tbody>
        {filas.map((i) => (
          <tr key={i}>
            <td>{i.toString(16).toUpperCase()}</td><td>{i}</td><td>{i.toString(2).padStart(4, "0")}</td>
            <td>{(i + 8).toString(16).toUpperCase()}</td><td>{i + 8}</td><td>{(i + 8).toString(2).padStart(4, "0")}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Algebra() {
  return (
    <>
      <header className="pagehead">
        <div className="pagehead__kicker">Arquitectura · sistemas numéricos</div>
        <h1>Álgebra binaria y hexadecimal</h1>
        <p>Cómo se convierte, cómo se suma y cómo se resta. Lo que hay que escribir a mano en los 16 ejercicios.</p>
      </header>

      <div className="grid grid--2">
        <Card title="Qué es cada base" kicker="1" tone="accent" className="card--tilt">
          <p>Un sistema <strong>posicional</strong> vale por la posición del dígito: cada posición pesa una potencia de la base.</p>
          <div className="formula">
            <b>Binario (base 2):</b>  0 y 1.  Posiciones: 8 · 4 · 2 · 1{`\n`}
            <b>Hexadecimal (base 16):</b> 0–9 y A–F.  Posiciones: 256 · 16 · 1
          </div>
          <div className="formula"><b>1 dígito hexadecimal = 4 bits = un nibble</b></div>
        </Card>

        <Card title="Equivalencias" kicker="2" tone="navy">
          <TablaEquivalencias />
        </Card>
      </div>

      <div className="grid grid--2" style={{ marginTop: 20 }}>
        <Card title="Binario → hexadecimal" kicker="3" tone="teal">
          <ol style={{ margin: "0 0 8px", paddingLeft: 20 }}>
            <li>Agrupa los bits de derecha a izquierda en bloques de 4.</li>
            <li>Si el primer bloque queda incompleto, completa con ceros a la izquierda.</li>
            <li>Cambia cada bloque por su dígito hexadecimal.</li>
          </ol>
          <div className="formula">101101011₂ → 0001 | 0110 | 1011 → 1 | 6 | B → <b>16B₁₆</b></div>
        </Card>

        <Card title="Hexadecimal → binario" kicker="4" tone="teal">
          <ol style={{ margin: "0 0 8px", paddingLeft: 20 }}>
            <li>Escribe cada dígito hexadecimal como su bloque de 4 bits.</li>
            <li>Une los bloques y quita los ceros iniciales.</li>
          </ol>
          <div className="formula">A7₁₆ → A = 1010 · 7 = 0111 → <b>10100111₂</b></div>
        </Card>
      </div>

      <div className="grid grid--2" style={{ marginTop: 20 }}>
        <Card title="Suma binaria" kicker="5" tone="accent">
          <div className="formula">0+0=0 · 0+1=1 · 1+1=10 · 1+1+1=11</div>
          <div className="formula">
            {"  1 0 1 1 0 1 0 1\n+ 0 0 1 1 0 0 1 1\n------------------\n  1 1 1 0 1 0 0 0  = 11101000₂ = 232"}
          </div>
          <p style={{ fontSize: 13.5, color: "var(--aula-muted)" }}>Comprobación: 181 + 51 = 232.</p>
        </Card>

        <Card title="Resta binaria" kicker="6" tone="accent">
          <p>Si el de arriba es menor, pido prestado: sumo 2 al de arriba y resto 1 al siguiente.</p>
          <div className="formula">
            {"  1 1 0 1 0 1 1 0\n− 0 1 1 0 1 1 0 0\n------------------\n  0 1 1 0 1 0 1 0  = 01101010₂ = 106"}
          </div>
          <p style={{ fontSize: 13.5, color: "var(--aula-muted)" }}>Comprobación: 214 − 108 = 106.</p>
        </Card>

        <Card title="Suma hexadecimal" kicker="7" tone="navy">
          <p>Como en decimal, pero al pasar de 15 restas 16 y llevas 1.</p>
          <div className="formula">3A + 27 → A + 7 = 17 → 1 y llevo 1 → 3 + 2 + 1 = 6 → <b>61₁₆</b></div>
        </Card>

        <Card title="Resta hexadecimal" kicker="8" tone="navy">
          <p>Si el de arriba es menor, pido prestado 16 y resto 1 al siguiente.</p>
          <div className="formula">9C − 4E → C − E: 12 + 16 = 28; 28 − 14 = 14 → E; 8 − 4 = 4 → <b>4E₁₆</b></div>
        </Card>
      </div>

      <Card title="Convierte en vivo" kicker="Herramienta" tone="teal" style={{ marginTop: 20 }}>
        <Convertidor />
      </Card>
    </>
  );
}
