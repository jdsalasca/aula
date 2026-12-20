/** Tipos compartidos de Aula. Todo el contenido está tipado. */

export type Tono = "ok" | "bad" | "info" | "warn";
export type EstadoMateria = "ok" | "alerta";

export interface Materia {
  nombre: string;
  nota: number;
  pct: number;
  pend: string;
  estado: EstadoMateria;
}

export interface Pendiente {
  fecha: string;
  materia: string;
  entrega: string;
  pts: number;
  estado: "abierto" | "sin fecha";
}

export interface EnlaceCampus {
  nombre: string;
  url: string;
}

export interface GeoGebra {
  n: number;
  nombre: string;
  url: string;
}

export interface PasoGuion {
  t: string;
  titulo: string;
  dice: string;
}

export interface ItemCheck {
  id: string;
  texto: string;
  pista?: string;
}

export interface CursoCalculo {
  titulo: string;
  cierre: string;
  puntos: number;
  enunciado: string;
  fuente: string;
  geogebra: GeoGebra[];
  pasos: PasoGuion[];
  checklist: ItemCheck[];
  campus: EnlaceCampus[];
}

export interface TemaArquitectura {
  n: number;
  nombre: string;
  resumen: string;
  /** Qué pide exactamente la guía para este tema. */
  pide: string;
  /** Cómo hacerlo, en pasos cortos. */
  como: string[];
  /** Ejemplo resuelto. */
  ejemplo: string;
  /** Lectura de la bibliografía de la guía relacionada con el tema. */
  lectura: string;
}

export interface PasoGuia {
  n: number;
  titulo: string;
  /** Cita textual de la guía, si la hay. */
  cita?: string;
  /** Qué hay que hacer en este paso. */
  hacer: string;
  /** Evidencia que queda. */
  evidencia?: string;
}

export interface CriterioRubrica {
  nombre: string;
  pts: number;
  descripcion: string;
}

export interface Fuente {
  autores: string;
  anio: string;
  titulo: string;
  detalle: string;
  url: string;
}

export interface Ejercicio {
  n: number;
  tipo: string;
  dado: string;
  pasos?: string;
  /** Cuadro vertical de la operación (solo operaciones). */
  cuadro?: string;
  /** Procedimiento completo paso a paso (con acarreos o préstamos). */
  procedimiento: string[];
  res: string;
  dec?: number;
}

export interface CursoArquitectura {
  titulo: string;
  cierre: string;
  puntos: number;
  /** El producto final en una frase. */
  producto: string;
  temas: TemaArquitectura[];
  pasosGuia: PasoGuia[];
  criterios: CriterioRubrica[];
  fuentes: Fuente[];
  guiaPdf: string;
  rubricaPdf: string;
  conversiones: Ejercicio[];
  operaciones: Ejercicio[];
  checklist: ItemCheck[];
  campus: EnlaceCampus[];
}

export interface Pregunta {
  q: string;
  opts: string[];
  ok: number;
  why: string;
}

/** Recurso creado por el usuario (se guarda en localStorage). */
export interface RecursoCreado {
  id: number;
  q: string;
  opts: string[];
  ok: number;
  why: string;
}

export interface Documento {
  id: string;
  titulo: string;
  materia: string;
  descripcion: string;
  md: string;
}
