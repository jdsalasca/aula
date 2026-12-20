// Contenido educativo de Aula · semestre 2026-2
import type {
  CursoArquitectura,
  CursoCalculo,
  Materia,
  Pendiente,
  Pregunta,
} from "./tipos";

/** Fecha de cierre de las entregas abiertas (hora local). */
export const CIERRE: string = "2026-12-21T23:55:00";

export const MATERIAS: Materia[] = [
  { nombre: "Cátedra Unadista", nota: 275, pct: 55.0, pend: "Reto 4 (100), Reto 5 (125)", estado: "ok" },
  { nombre: "Análisis de Datos", nota: 247, pct: 49.0, pend: "Tarea 4 (125), Tarea 5 (125)", estado: "ok" },
  { nombre: "Probabilidad", nota: 225, pct: 45.0, pend: "Tarea 3 (150), Tarea 4 (125)", estado: "ok" },
  { nombre: "Inglés A2", nota: 193, pct: 38.6, pend: "Task 4 (85), Task 5 (90), Task 6 (125)", estado: "ok" },
  { nombre: "Gestión de TI", nota: 140, pct: 28.0, pend: "Tarea 3 (115), Tarea 4 (120), Tarea 5 (125)", estado: "alerta" },
  { nombre: "Arquitectura", nota: 129, pct: 25.8, pend: "Tarea 3 (100), Tarea 4 (125), Tarea 5 (125)", estado: "alerta" },
  { nombre: "Cálculo Integral", nota: 94, pct: 18.8, pend: "Fase 3 (95), Fase 4 (95), Fase 5 (125)", estado: "alerta" },
];

export const PENDIENTES_DICIEMBRE: Pendiente[] = [
  { fecha: "lun 21/12 · 23:55", materia: "Cálculo", entrega: "Fase 3", pts: 95, estado: "abierto" },
  { fecha: "lun 21/12 · 23:55", materia: "Arquitectura", entrega: "Tarea 3", pts: 100, estado: "abierto" },
  { fecha: "dom 27/12 · 23:55", materia: "Gestión", entrega: "Tarea 3", pts: 115, estado: "abierto" },
  { fecha: "sin confirmar", materia: "Cátedra", entrega: "Reto 4", pts: 100, estado: "sin fecha" },
];

export const CALCULO: CursoCalculo = {
  titulo: "Cálculo Integral · Fase 3",
  cierre: "lunes 21 de diciembre · 23:55",
  puntos: 95,
  enunciado:
    "Oscilaciones amortiguadas: la corriente generada por la dispersión de contaminantes varía según I′(x) = e^(2x) sin(3x) (amperios por segundo). Si I(0) = 0, determine la función corriente I(x).",
  fuente: "Anexo 5 · Tabla 2, literal E · UNAD",
  geogebra: [
    { n: 1, nombre: "Sustitución", url: "https://www.geogebra.org/calculator?command=Integral(exp(x)%2F(exp(x)%2B1)%2Cx)" },
    { n: 2, nombre: "Por partes", url: "https://www.geogebra.org/calculator?command=Integral(exp(2x)*sin(3x)%2Cx)" },
    { n: 3, nombre: "Fracciones parciales", url: "https://www.geogebra.org/calculator?command=Integral((4x-1)%2F(x%5E2-4x%2B3)%2Cx)" },
    { n: 4, nombre: "Sustitución trigonométrica", url: "https://www.geogebra.org/calculator?command=Integral(1%2Fsqrt(1%2Bx%5E2)%2Cx)" },
  ],
  pasos: [
    { t: "0:00–0:10", titulo: "Saludo (español)", dice: "Buenos días. Mi nombre es Juan David Salas Camargo, del grupo 100411_30." },
    { t: "0:10–0:30", titulo: "Presentación (inglés)", dice: "Good morning. My name is Juan David Salas Camargo. I am a Systems Engineering student at UNAD, CEAD Tunja. In this video I will explain the integration by parts method for problem number two, literal E." },
    { t: "0:30–1:05", titulo: "El problema y el método", dice: "El Anexo 5, Tabla 2, plantea I′(x) = e^(2x) sen(3x), con I(0) = 0. Es un producto de exponencial por seno; uso integración por partes: ∫u dv = u·v − ∫v·du (Stewart, 2018)." },
    { t: "1:05–2:20", titulo: "Primera aplicación", dice: "u = e^(2x), dv = sen(3x) dx → du = 2e^(2x) dx, v = −cos(3x)/3. I = −e^(2x)cos(3x)/3 + (2/3)J, con J = ∫e^(2x)cos(3x)dx = e^(2x)sen(3x)/3 − (2/3)I." },
    { t: "2:20–3:25", titulo: "Despejar I", dice: "I + (4/9)I = e^(2x)[(2/9)sen(3x) − (1/3)cos(3x)] → (13/9)I = e^(2x)[2sen(3x) − 3cos(3x)]/9 → I = e^(2x)[2sen(3x) − 3cos(3x)]/13 + C." },
    { t: "3:25–3:55", titulo: "Condición inicial", dice: "I(0) = 0 → 0 = (0 − 3)/13 + C → C = 3/13. Solución: I(x) = e^(2x)[2sen(3x) − 3cos(3x)]/13 + 3/13." },
    { t: "3:55–4:30", titulo: "Verificación y significado", dice: "Al derivar se recupera e^(2x)sen(3x). La corriente acumulada mide el arrastre de contaminante; un valor alto indica mayor dispersión." },
    { t: "4:30–4:50", titulo: "Cierre", dice: "Con la condición inicial la corriente queda determinada. Muchas gracias." },
  ],
  checklist: [
    { id: "c1", texto: "Grabar el video del problema 2", pista: "Máximo 5 min. Guion de arriba. Saludo, inglés y desarrollo." },
    { id: "c2", texto: "Subir el video a YouTube como «no listado»" },
    { id: "c3", texto: "Pasar el enlace del video", pista: "Para la Tabla 5 del documento." },
    { id: "c4", texto: "Publicar en el foro los enlaces de GeoGebra y el video" },
    { id: "c5", texto: "Subir el PDF a la actividad" },
  ],
  campus: [
    { nombre: "Aula del curso", url: "https://campus166.unad.edu.co/ses126/course/view.php?id=37" },
    { nombre: "Actividad Fase 3", url: "https://campus166.unad.edu.co/ses126/mod/assign/view.php?id=11141" },
    { nombre: "Foro de la Fase 3", url: "https://campus166.unad.edu.co/ses126/mod/forum/view.php?id=11140" },
    { nombre: "Hilo de la tutora", url: "https://campus166.unad.edu.co/ses126/mod/forum/discuss.php?d=8024" },
  ],
};

export const ARQUITECTURA: CursoArquitectura = {
  titulo: "Arquitectura de Computadores · Tarea 3",
  cierre: "lunes 21 de diciembre · 23:55",
  puntos: 100,
  temas: [
    { n: 1, nombre: "Sistemas numéricos: base 2 y base 16", resumen: "Dos símbolos (0,1) y dieciséis (0–9, A–F). Cada dígito hexadecimal sintetiza 4 bits: un nibble." },
    { n: 2, nombre: "Conversiones a mano alzada", resumen: "8 ejercicios: 4 binario→hexadecimal y 4 hexadecimal→binario." },
    { n: 3, nombre: "Aritmética computacional", resumen: "8 operaciones: 2 sumas y 2 restas binarias (8 bits) y 2 sumas y 2 restas hex (00–FF)." },
    { n: 4, nombre: "Cuadro sinóptico", resumen: "CPU, memoria, controladores de buses y periféricos de E/S." },
    { n: 5, nombre: "Fichas nemotécnicas", resumen: "8086, sus registros internos y el lenguaje ensamblador (TASM/MASM) con sufijos b y h." },
  ],
  conversiones: [
    { n: 1, tipo: "bin→hex", dado: "101101011", pasos: "0001 | 0110 | 1011 → 1 | 6 | B", res: "16B₁₆" },
    { n: 2, tipo: "bin→hex", dado: "111100001", pasos: "0001 | 1110 | 0001 → 1 | E | 1", res: "1E1₁₆" },
    { n: 3, tipo: "bin→hex", dado: "1010101010", pasos: "0010 | 1010 | 1010 → 2 | A | A", res: "2AA₁₆" },
    { n: 4, tipo: "bin→hex", dado: "110110111", pasos: "0001 | 1011 | 0111 → 1 | B | 7", res: "1B7₁₆" },
    { n: 5, tipo: "hex→bin", dado: "3F", pasos: "3 → 0011    F → 1111", res: "00111111₂" },
    { n: 6, tipo: "hex→bin", dado: "A7", pasos: "A → 1010    7 → 0111", res: "10100111₂" },
    { n: 7, tipo: "hex→bin", dado: "1C9", pasos: "1 → 0001   C → 1100   9 → 1001", res: "000111001001₂" },
    { n: 8, tipo: "hex→bin", dado: "D2", pasos: "D → 1101    2 → 0010", res: "11010010₂" },
  ],
  operaciones: [
    { n: 9, tipo: "suma binaria", dado: "10110101₂ + 00110011₂", res: "11101000₂", dec: 232 },
    { n: 10, tipo: "suma binaria", dado: "01011010₂ + 00110101₂", res: "10001111₂", dec: 143 },
    { n: 11, tipo: "resta binaria", dado: "11010110₂ − 01101100₂", res: "01101010₂", dec: 106 },
    { n: 12, tipo: "resta binaria", dado: "10010110₂ − 00110011₂", res: "01100011₂", dec: 99 },
    { n: 13, tipo: "suma hex", dado: "3A₁₆ + 27₁₆", res: "61₁₆", dec: 97 },
    { n: 14, tipo: "suma hex", dado: "1F₁₆ + B4₁₆", res: "D3₁₆", dec: 211 },
    { n: 15, tipo: "resta hex", dado: "9C₁₆ − 4E₁₆", res: "4E₁₆", dec: 78 },
    { n: 16, tipo: "resta hex", dado: "A7₁₆ − 5B₁₆", res: "4C₁₆", dec: 76 },
  ],
  checklist: [
    { id: "a1", texto: "Pasar a mano alzada los 16 ejercicios", pista: "8 conversiones + 8 operaciones." },
    { id: "a2", texto: "Tomar fotos nítidas de los ejercicios" },
    { id: "a3", texto: "Pegar las fotos en las diapositivas 5 y 6", pista: "Marcos punteados del PPTX." },
    { id: "a4", texto: "Subir la presentación a Canva/Genially y hacerla pública" },
    { id: "a5", texto: "Pasar el enlace público de la presentación" },
    { id: "a6", texto: "Publicar en el foro y retroalimentar a un compañero" },
    { id: "a7", texto: "Subir el PDF a la actividad" },
  ],
  campus: [
    { nombre: "Aula del curso", url: "https://campus162.unad.edu.co/ses123/course/view.php?id=17" },
    { nombre: "Actividad Tarea 3", url: "https://campus162.unad.edu.co/ses123/mod/assign/view.php?id=1490" },
    { nombre: "Foro de la Tarea 3", url: "https://campus162.unad.edu.co/ses123/mod/forum/view.php?id=1489" },
    { nombre: "Hilo del tutor", url: "https://campus162.unad.edu.co/ses123/mod/forum/discuss.php?d=2228" },
  ],
};

export const QUIZ: Pregunta[] = [
  {
    q: "¿Cuántos grupos de 5 se pueden formar con 25 estudiantes?",
    opts: ["6.375.600", "53.130", "120", "25"],
    ok: 1,
    why: "C(25,5) = 25!/(5!·20!) = 53.130. El 6.375.600 son las variaciones (con orden).",
  },
  {
    q: "En la integración por partes, ¿qué se hace si la integral se repite?",
    opts: ["Se abandona el método", "Se despeja la integral", "Se divide entre 2", "Se suma una constante"],
    ok: 1,
    why: "Cuando I aparece a los dos lados, se agrupa y se despeja: (13/9)I = …",
  },
  {
    q: "¿Cuánto es 1111₂ en hexadecimal?",
    opts: ["F", "E", "15", "1E"],
    ok: 0,
    why: "1111₂ = 15₁₀ = F₁₆. Un nibble = un dígito hexadecimal.",
  },
  {
    q: "¿Por qué en la combinación se divide entre 5!?",
    opts: ["Para quitar el orden repetido", "Para sumar casos", "Por la condición inicial", "Para pasar a decimal"],
    ok: 0,
    why: "Cada grupo se contó 120 veces (5! = 120); la división elimina esas repeticiones.",
  },
  {
    q: "Si I(0) = 0 en I(x) = e^(2x)[2sen(3x) − 3cos(3x)]/13 + C, ¿cuánto vale C?",
    opts: ["3/13", "−3/13", "0", "13/3"],
    ok: 0,
    why: "I(0) = (0 − 3)/13 + C = 0 → C = 3/13.",
  },
  {
    q: "En base 16, ¿cuánto es 3A + 27?",
    opts: ["61", "5D", "67", "6A"],
    ok: 0,
    why: "A + 7 = 17 = 1 y llevo 1; 3 + 2 + 1 = 6 → 61₁₆ = 97₁₀.",
  },
];
