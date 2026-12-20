import { useState } from "react";

interface Valor {
  bin: string;
  hex: string;
  dec: string;
}

const INICIAL: Valor = { bin: "101101011", hex: "16B", dec: "363" };

function limpiar(v: string, patron: string): string {
  return [...v.toUpperCase()].filter((c) => patron.includes(c)).join("");
}

/** Convertidor binario ↔ hexadecimal ↔ decimal en vivo. */
export default function Convertidor() {
  const [valor, setValor] = useState<Valor>(INICIAL);
  const [error, setError] = useState("");

  function cambiar(campo: keyof Valor, texto: string) {
    setError("");
    try {
      if (campo === "bin") {
        const v = limpiar(texto, "01");
        const n = v ? parseInt(v, 2) : null;
        setValor({ bin: v, hex: n === null ? "" : n.toString(16).toUpperCase(), dec: n === null ? "" : String(n) });
      } else if (campo === "hex") {
        const v = limpiar(texto, "0123456789ABCDEF");
        const n = v ? parseInt(v, 16) : null;
        setValor({ hex: v, bin: n === null ? "" : n.toString(2), dec: n === null ? "" : String(n) });
      } else {
        const v = texto.replace(/[^0-9]/g, "");
        const n = v ? parseInt(v, 10) : null;
        if (n !== null && n > 0xffffff) throw new Error("máximo 16.777.215 (FFFFFF)");
        setValor({ dec: v, bin: n === null ? "" : n.toString(2), hex: n === null ? "" : n.toString(16).toUpperCase() });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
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
      {error && <p className="conv__error">{error}</p>}
      <p className="conv__nibbles">
        Agrupado en nibbles: <code>{nibbles || "—"}</code>
      </p>
    </div>
  );
}
