# Arquitectura de Computadores · Tarea 3 — Paso a paso

**Cierre: lunes 21 de diciembre de 2026, 23:55** (quedan 2 días)
**Puntaje: 100 puntos**
**Entrega: un documento PDF** en la actividad `mod/assign id=1490`.
**Tutor: Ing. Carlos Eduardo Niño Pedroza.**
**Grupo: 202016893_20.**

## Los insumos y los criterios

- `02 Arquitectura - Tarea 3\Rubrica_Arquitectura_Tarea3.pdf`:
  - Criterio 1 (70 pts): comprende e identifica sistemas numéricos, métodos de conversión, operaciones y componentes de la arquitectura.
  - Criterio 2 (15 pts): conclusiones argumentativas.
  - Criterio 3 (15 pts): documento en PDF con estructura y APA.
- `02 Arquitectura - Tarea 3\Guia_Oficial_Tarea3.pdf`: la guía de la actividad.
- `02 Arquitectura - Tarea 3\Modelo visual - Abrir en ChatGPT.url`: enlace a un modelo visual guardado en ChatGPT (ábrelo en tu sesión).

## Estado actual

- No hay carpeta `entrega3` con un PDF final ni una presentación.
- En el foro de la Tarea 3 (`discuss.php?d=2228`) ya publicaste un avance (13/12) con la conversión binario → hexadecimal.
- El tutor respondió el 14/12: el ejemplo es correcto. Pide aplicar el método a las **4 conversiones de binario a hexadecimal y las 4 de hexadecimal a binario**, a mano alzada, y compartir **fotografías legibles** con la agrupación, las equivalencias y el resultado.
- No hay envíos en la actividad.

## Qué pide la guía (producto final)

Un documento **PDF** llamado `Tarea3_SuNombre.pdf` (o similar) que contenga:

1. Portada con datos del estudiante y del curso.
2. Introducción, objetivo general y objetivos específicos.
3. **Enlace público y operativo de una presentación online** (PowerPoint, Canva, Genially u otra) con los **5 temas** completamente desarrollados:
   - **Tema 1** · Sistemas numéricos binario (base 2) y hexadecimal (base 16): explicación conceptual y gráfica; método de conversión directa entre las dos bases usando **nibbles (grupos de 4 bits)**, sin pasar por decimal ni octal.
   - **Tema 2** · **8 ejercicios de conversión a mano alzada** (fotos nítidas en las diapositivas): 4 binario → hexadecimal y 4 hexadecimal → binario, con su procedimiento.
   - **Tema 3** · **8 ejercicios de aritmética a mano alzada**, con acarreos y préstamos: 2 sumas binarias y 2 restas binarias (máximo 8 bits / 1 byte), 2 sumas hexadecimales y 2 restas hexadecimales (valores de 00 a FF).
   - **Tema 4** · **Cuadro sinóptico** de los componentes internos: CPU, memoria, controladores de buses, periféricos de E/S.
   - **Tema 5** · **Tres fichas nemotécnicas**:
     - el microprocesador 8086,
     - sus registros internos (datos, segmento, puntero de pila, banderas),
     - el lenguaje ensamblador (TASM, MASM), mostrando cómo se declaran los valores binarios (sufijo `b`) y hexadecimales (sufijo `h`).
4. **5 conclusiones técnicas**.
5. **Referencias bibliográficas en APA 7.ª**.

Además, en el foro: compartir avances y hacer **al menos una retroalimentación crítica y constructiva** a un compañero.

## Pasos sugeridos (con lo que ya tienes)

### Paso 1 · Decide la herramienta de la presentación (10 min)

- Canva o Genially (enlace público fácil) o PowerPoint en OneDrive/Google Slides.
- Al terminar, comprueba que el enlace abra sin iniciar sesión.

### Paso 2 · Prepara el Tema 1 (explicación conceptual) (30–40 min)

Contenido mínimo:
- Qué es una base numérica.
- Base 2 (binario): dos dígitos, 0 y 1, posición = potencia de 2.
- Base 16 (hexadecimal): dieciséis símbolos, 0–9 y A–F (A=10 … F=15), posición = potencia de 16.
- Tabla de equivalencias de los dieciséis valores y la relación: **1 dígito hexadecimal = 4 bits = un nibble**.
- Ejemplo breve: `1111₂ = F₁₆`; `1010₂ = A₁₆`.
- Diagrama o tabla que muestre cómo cada dígito hexadecimal sintetiza exactamente 4 bits.

### Paso 3 · Resuelve a mano alzada el Tema 2 (8 conversiones) (30–45 min)

En papel, con tinta visible y letra legible:
- 4 conversiones binario → hexadecimal (agrupando de derecha a izquierda en bloques de 4 bits; completar con ceros a la izquierda si sobra).
- 4 conversiones hexadecimal → binario (cada dígito hex se reemplaza por su bloque de 4 bits).
- Toma **fotos nítidas** donde se vea la agrupación, las equivalencias y el resultado final.
- Añádelas a las diapositivas del Tema 2.

### Paso 4 · Resuelve a mano alzada el Tema 3 (8 operaciones) (40–60 min)

- 2 sumas binarias + 2 restas binarias (máximo 8 bits por número). Muestra los acarreos (carries) y préstamos (borrows).
- 2 sumas hexadecimales + 2 restas hexadecimales (de 00 a FF). Muestra el paso a paso.
- Fotos nítidas en las diapositivas del Tema 3.

### Paso 5 · Construye el Tema 4 (cuadro sinóptico) (20–30 min)

- Esquema donde se conecten: **CPU, memoria, controladores de buses y periféricos de E/S**.
- Explica la interacción (qué hace cada componente y cómo se comunica).
- Puede hacerse en Canva/Genially, con diagramas y llaves.

### Paso 6 · Diseña el Tema 5 (tres fichas nemotécnicas) (20–30 min)

Tres tarjetas visuales:
1. **Microprocesador 8086**: características principales.
2. **Registros internos del 8086**: datos (AX, BX, CX, DX y sus mitades), segmento (CS, DS, SS, ES), puntero de pila (SP, BP), banderas (FLAGS).
3. **Lenguaje ensamblador TASM/MASM**: ejemplo de declaración de valores, con los sufijos `b` (binario) y `h` (hexadecimal).

### Paso 7 · Redacta el documento PDF (40–60 min)

Estructura mínima:
1. Portada (datos del estudiante y curso).
2. Introducción.
3. Objetivo general y objetivos específicos.
4. Enlace público de la presentación online.
5. (Opcional: capturas o resumen de la presentación.)
6. 5 conclusiones técnicas.
7. Referencias APA 7.

Fuentes de la guía: Martínez Amador (2012), Rocabado Moreno y Arias Figueroa (2016), Dueñas Meza et al. (2021), Raya Cabrera y Raya González (2015), Blanco Martín (2013), Soto (2020, OVI de la UNAD).

### Paso 8 · Foro (15 min)

- Publica tus avances de los ejercicios (con fotos legibles).
- Busca un mensaje de un compañero y hazle una retroalimentación técnica, crítica y constructiva.
- Ojo: en el hilo de la Tarea 3 solo aparecen los mensajes del tutor y los tuyos; si no hay compañeros en ese foro, usa el foro general «Noticias y foro general del curso» o avísale al tutor por mensaje.

### Paso 9 · Entrega (5 min)

- Sube el **PDF** a la actividad `mod/assign id=1490`.
- Verifica que diga «Enviado para calificar».
- Antes del lunes 21/12, 23:55.

## Checklist final

- [ ] Presentación online con los 5 temas completa y pública.
- [ ] Tema 1: texto + tabla/diagrama de nibbles.
- [ ] Tema 2: 8 conversiones a mano alzada con fotos nítidas.
- [ ] Tema 3: 8 operaciones a mano alzada con acarreos y préstamos.
- [ ] Tema 4: cuadro sinóptico de CPU, memoria, buses y E/S.
- [ ] Tema 5: tres fichas nemotécnicas (8086, registros, ensamblador con sufijos `b`/`h`).
- [ ] PDF con portada, introducción, objetivos, enlace, 5 conclusiones y referencias APA 7.
- [ ] Enlace de la presentación probado en ventana privada.
- [ ] Foro: avance publicado y retroalimentación a un compañero.
- [ ] PDF subido y estado «Enviado para calificar».
