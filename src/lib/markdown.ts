/**
 * Parser de Markdown de Aula.
 *
 * Usa `marked` para convertir Markdown a HTML y expone utilidades para
 * extraer los enlaces y los títulos de un documento. Así el contenido se
 * escribe una sola vez en `.md` y la app lo muestra con estilos.
 */
import { marked } from "marked";

export interface EnlaceMd {
  texto: string;
  url: string;
}

export interface ResumenMd {
  titulo: string;
  palabras: number;
  enlaces: EnlaceMd[];
}

marked.setOptions({ gfm: true, breaks: false });

/** Convierte un texto Markdown a HTML. */
export function parseMarkdown(md: string): string {
  return marked.parse(md, { async: false }) as string;
}

/** Extrae los enlaces `[texto](url)` y las URLs sueltas del Markdown (sin duplicados). */
export function extraerEnlaces(md: string): EnlaceMd[] {
  const salida: EnlaceMd[] = [];
  const vistos = new Set<string>();
  const add = (texto: string, url: string) => {
    if (!vistos.has(url)) {
      vistos.add(url);
      salida.push({ texto, url });
    }
  };
  const reMd = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let m: RegExpExecArray | null;
  while ((m = reMd.exec(md)) !== null) add(m[1], m[2]);
  const reUrl = /https?:\/\/[^\s)<>"']+/g;
  while ((m = reUrl.exec(md)) !== null) add(m[0], m[0]);
  return salida;
}

/** Primer encabezado `# ...` del documento, o null si no hay. */
export function primerTitulo(md: string): string | null {
  const m = /^#\s+(.+)$/m.exec(md);
  return m ? m[1].trim() : null;
}

/** Quita el primer encabezado `# ...` para no duplicar el título de la tarjeta. */
export function quitarPrimerTitulo(md: string): string {
  return md.replace(/^#\s+.+\n?/, "");
}

/** Resumen rápido para la tarjeta de un documento. */
export function resumen(md: string, fallback: string): ResumenMd {
  return {
    titulo: primerTitulo(md) ?? fallback,
    palabras: md.split(/\s+/).filter(Boolean).length,
    enlaces: extraerEnlaces(md),
  };
}
