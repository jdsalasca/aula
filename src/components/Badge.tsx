import type { ReactNode } from "react";
import type { Tono } from "../data/tipos";

interface Props {
  children: ReactNode;
  tone?: Tono;
}

/** Etiqueta corta de estado. */
export default function Badge({ children, tone }: Props) {
  return <span className={`badge ${tone ? `badge--${tone}` : ""}`}>{children}</span>;
}
