# Guion del video de sustentación · Cálculo Fase 3

**Problema 2 · integración por partes · literal E**
Duración objetivo: **4:50** (la guía pone máximo 5 minutos).
Subir a YouTube como «no listado» y pegar el enlace en la Tabla 5 y en el foro.

---

## Fuentes que se citan en el video

- **Guía de aprendizaje Fase 3 · Cálculo Integral (100411)** — UNAD. Pide: una única letra para todos los
  problemas, verificar en GeoGebra, anexar los enlaces y sustentar el problema de integración por partes.
- **Anexo 5 · Tabla 2, literal E** — UNAD. Enunciado: *«Oscilaciones amortiguadas: la corriente generada por la
  dispersión de contaminantes varía según I′(x) = e^(2x) sin(3x) (amperios por segundo). Si I(0) = 0, determine
  la función corriente I(x)».*
- **Stewart, J. (2018).** *Cálculo de una variable: trascendentes tempranas* (8.ª ed.). Cengage Learning.
  Fórmula de integración por partes: ∫ u dv = u·v − ∫ v·du.
- **Zill, D. G. y Wright, W. S. (2011).** *Cálculo: trascendentes tempranas* (4.ª ed.). McGraw-Hill.

---

## 0:00 – 0:10 · Saludo (español)

«Buenos días. Mi nombre es Juan David Salas Camargo, del grupo 100411_30.»

## 0:10 – 0:30 · Presentación personal (inglés)

«Good morning. My name is Juan David Salas Camargo. I am a Systems Engineering student at UNAD,
CEAD Tunja, and this is the Integrals course. In this video I will explain the integration by
parts method for problem number two, literal E.»

## 0:30 – 1:05 · El problema y la decisión del método

«El Anexo 5, en la Tabla 2, plantea para el literal E las oscilaciones amortiguadas: la corriente
generada por la dispersión de contaminantes varía según

    I′(x) = e^(2x) · sen(3x)   amperios por segundo,

y pide la función corriente I(x) con la condición inicial I(0) = 0.

Es un producto de una exponencial por un seno. Ninguna de las dos se simplifica sola al derivar,
y por eso elijo la integración por partes, que según Stewart (2018) se apoya en

    ∫ u dv = u·v − ∫ v·du. »

## 1:05 – 2:20 · Primera aplicación

«Eligo u = e^(2x) y dv = sen(3x) dx. Entonces du = 2e^(2x) dx y v = −cos(3x)/3.

Aplico la fórmula:

    I = − e^(2x) cos(3x)/3 + (2/3) ∫ e^(2x) cos(3x) dx

La integral que aparece es del mismo tipo: exponencial por coseno. La llamo J y la resuelvo también
por partes, con u = e^(2x) y dv = cos(3x) dx. Entonces du = 2e^(2x) dx y v = sen(3x)/3:

    J = e^(2x) sen(3x)/3 − (2/3) I

Al sustituir J en la expresión anterior, la integral I queda a los dos lados. Eso no es un error:
es lo que permite despejarla.»

## 2:20 – 3:25 · Despejar I

«Sustituyo:

    I = − e^(2x) cos(3x)/3 + (2/3)[ e^(2x) sen(3x)/3 − (2/3) I ]

Distribuyo:

    I = − e^(2x) cos(3x)/3 + (2/9) e^(2x) sen(3x) − (4/9) I

Paso el −(4/9) I al lado izquierdo:

    I + (4/9) I = e^(2x)[ (2/9) sen(3x) − (1/3) cos(3x) ]

    (13/9) I = e^(2x)[ 2 sen(3x) − 3 cos(3x) ] / 9

Multiplico por 9 y divido entre 13:

    I = e^(2x) [ 2 sen(3x) − 3 cos(3x) ] / 13 + C

Esa es la integral indefinida.»

## 3:25 – 3:55 · Condición inicial

«El enunciado da I(0) = 0. Sustituyo x = 0:

    0 = e^0 [ 2 sen(0) − 3 cos(0) ] / 13 + C
    0 = [ 0 − 3 ] / 13 + C
    C = 3/13

Entonces la solución del problema es:

    I(x) = e^(2x) [ 2 sen(3x) − 3 cos(3x) ] / 13 + 3/13 »

## 3:55 – 4:30 · Verificación y significado

«Para comprobar, derivo la solución:

    d/dx [ e^(2x) (2 sen 3x − 3 cos 3x) / 13 ]
    = e^(2x) [ 2(2 sen 3x − 3 cos 3x) + (6 cos 3x + 9 sen 3x) ] / 13
    = e^(2x) [ 4 sen 3x − 6 cos 3x + 6 cos 3x + 9 sen 3x ] / 13
    = e^(2x) · 13 sen 3x / 13 = e^(2x) sen(3x)

que es la función original. La verificación también está en GeoGebra.

¿Qué significa? La corriente acumulada depende de la oscilación de la dispersión. Un valor alto
indica mayor arrastre de contaminante en ese punto; el modelo sirve para comparar tramos del río.»

## 4:30 – 4:50 · Cierre

«Con la condición inicial, la corriente queda determinada. La integral representa la corriente
acumulada asociada a la dispersión del contaminante. Muchas gracias.»

---

## Notas para grabar

- Muestra en pantalla el desarrollo escrito a mano o el tablero digital.
- Di en voz alta la fórmula y los números mientras los señalas.
- Enlace de GeoGebra del problema 2:
  https://www.geogebra.org/calculator?command=Integral(exp(2x)*sin(3x)%2Cx)
- El enlace del video (no listado) va en la Tabla 5 del documento y en el foro.

## Preguntas de reflexión del Anexo 5 (para el documento, no para el video)

1. ¿Qué magnitud física representa la función que integraste? ¿Qué significaría para la comunidad que ese
   valor sea alto o bajo?
2. Si el resultado indicara un riesgo para la salud o el medio ambiente, ¿cómo usarías ese dato para liderar
   una acción comunitaria y comunicarlo a los agricultores y autoridades?
