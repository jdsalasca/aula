import { useEffect, useState } from "react";

interface Props {
  /** Fecha ISO de cierre. */
  fecha: string;
}

/** Cuenta regresiva viva hasta la fecha de cierre. */
export default function CuentaAtras({ fecha }: Props) {
  const [texto, setTexto] = useState("");

  useEffect(() => {
    const meta = new Date(fecha).getTime();
    const pintar = () => {
      const ms = meta - Date.now();
      if (ms <= 0) return setTexto("Plazo vencido");
      const d = Math.floor(ms / 86400000);
      const h = Math.floor((ms % 86400000) / 3600000);
      const m = Math.floor((ms % 3600000) / 60000);
      setTexto(`${d} días · ${h} h · ${m} min`);
    };
    pintar();
    const t = setInterval(pintar, 30000);
    return () => clearInterval(t);
  }, [fecha]);

  return <span>{texto}</span>;
}
