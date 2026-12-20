import { useMemo } from "react";
import { parseMarkdown } from "../lib/markdown";

interface Props {
  /** Texto Markdown en crudo. */
  fuente: string;
  className?: string;
}

/**
 * Previsualiza Markdown con los estilos de Aula.
 * El HTML se genera con `parseMarkdown` y se inyecta en un contenedor `.md`.
 */
export default function Markdown({ fuente, className = "" }: Props) {
  const html = useMemo(() => parseMarkdown(fuente), [fuente]);
  return <div className={`md ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
