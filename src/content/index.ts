import type { Documento } from "../data/tipos";
import guionCalculo from "./guion-calculo.md?raw";
import foroCalculo from "./foro-calculo.md?raw";
import foroArquitectura from "./foro-arquitectura.md?raw";
import ejerciciosArquitectura from "./ejercicios-arquitectura.md?raw";
import pasoCalculo from "./paso-a-paso-calculo.md?raw";
import pasoArquitectura from "./paso-a-paso-arquitectura.md?raw";

/** Documentos Markdown disponibles para previsualizar dentro de Aula. */
export const DOCUMENTOS: Documento[] = [
  {
    id: "guion-calculo",
    titulo: "Guion del video · Cálculo Fase 3",
    materia: "Cálculo",
    descripcion: "Guion hablado de 4:50 min del problema 2, con citas del curso.",
    md: guionCalculo,
  },
  {
    id: "foro-calculo",
    titulo: "Texto para el foro · Cálculo",
    materia: "Cálculo",
    descripcion: "Respuesta a la tutora con los 4 enlaces de GeoGebra y el video.",
    md: foroCalculo,
  },
  {
    id: "guia-calculo",
    titulo: "Paso a paso · Cálculo Fase 3",
    materia: "Cálculo",
    descripcion: "Qué está hecho, qué falta y en qué orden.",
    md: pasoCalculo,
  },
  {
    id: "ejercicios-arquitectura",
    titulo: "Ejercicios · Arquitectura Tarea 3",
    materia: "Arquitectura",
    descripcion: "Los 16 ejercicios resueltos para pasar a mano alzada.",
    md: ejerciciosArquitectura,
  },
  {
    id: "foro-arquitectura",
    titulo: "Texto para el foro · Arquitectura",
    materia: "Arquitectura",
    descripcion: "Respuesta al tutor con las 8 conversiones.",
    md: foroArquitectura,
  },
  {
    id: "guia-arquitectura",
    titulo: "Paso a paso · Arquitectura Tarea 3",
    materia: "Arquitectura",
    descripcion: "Qué pide la guía, cómo se arma y qué falta.",
    md: pasoArquitectura,
  },
];
