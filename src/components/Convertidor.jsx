import { useState } from "react";

function limpiar(v, patron) {
  return [...v.toUpperCase()].filter((c) => patron.includes(c)).join("");
}

export default function Convertidor() {
  const [valor, setValor] = useState({ bin: "101101011", hex: "16B", dec: "363" });
  const [error, setError] = useState("");

  function cambiar(campo, texto) {
    setError("");
    try {
      let n = null;
      if (campo === "bin") {
        const v = limpiar(texto, "01");
        n = v ? parseInt(v, 2) : null;
        setValor({ bin: v, hex: n === null ? "" : n.toString(16).toUpperCase(), dec: n === null ? "" : String(n) });
      } else if (campo === "hex") {
        const v = limpiar(texto, "0123456789ABCDEF");
        n = v ? parseInt(v, 16) : null;
        setValor({ hex: v, bin: n === null ? "" : n.toString(2), dec: n === null ? "" : String(n) });
      } else {
        const v = texto.replace(/[^0-9]/g, "");
        n = v ? parseInt(v, 10) : null;
        if (n !== null && n > 0xffffff) throw new Error("máximo 16.777.215 (FFFFFF)");
        setValor({ dec: v, bin: n === null ? "" : n.toString(2), hex: n === null ? "" : n.toString(16).toUpperCase() });
      }
    } catch (e) {
      setError(String(e.message || e));
    }
  }

  const nibbles = valor.bin ? valor.bin.replace(/\B(?=(\d{4})+(?!\d))/g, " ") : "";

  return (
    <div>
      <div className="conv">
        <div>
          <label htmlFor="conv-bin">Binario</label>
          <input id="conv-bin" value={valor.bin} onChange={(e) => cambiar("bin", e.target.value)} inputMode="numeric" />
        </div>
        <div>
          <label htmlFor="conv-hex">Hexadecimal</label>
          <input id="conv-hex" value={valor.hex} onChange={(e) => cambiar("hex", e.target.value)} />
        </div>
        <div>
          <label htmlFor="conv-dec">Decimal</label>
          <input id="conv-dec" value={valor.dec} onChange={(e) => cambiar("dec", e.target.value)} inputMode="numeric" />
        </div>
      </div>
      {error && <p style={{ color: "var(--aula-bad)", fontSize: 13 }}>{error}</p>}
      <p style={{ margin: "12px 0 0", fontSize: 13.5, color: "var(--aula-muted)" }}>
        Agrupado en nibbles: <code>{nibbles || "—"}</code>
      </p>
    </div>
  );
}
