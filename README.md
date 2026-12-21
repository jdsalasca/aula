# Aula

Contenido educativo interactivo hecho con **React + Vite + TypeScript + SCSS**. Reúne el estado de las
materias del semestre 2026-2, las entregas abiertas, los guiones, los ejercicios y recursos para practicar.

## Correr

```bash
bun install        # o npm install
bun run dev        # http://127.0.0.1:5199
bun run build      # build a dist/
bunx tsc --noEmit  # chequeo de tipos
```

## Páginas

| Ruta | Qué muestra |
|---|---|
| `#/` | Inicio: notas de las 7 materias, pendientes de diciembre y cuenta atrás |
| `#/calculo` | Cálculo Fase 3: enunciado del literal E, guion del video, enlaces de GeoGebra y checklist |
| `#/arquitectura` | Arquitectura Tarea 3: los 5 temas y los 16 ejercicios en acordeón |
| `#/algebra` | Guía de álgebra binaria y hexadecimal + convertidor en vivo |
| `#/recursos` | Quiz de práctica y editor para crear tus propios recursos |
| `#/docs` | Documentos Markdown previsualizados con el parser de Aula (guiones, foros, guías) |
| `#/copiar` | **Cuaderno de copia**: los 16 ejercicios de Arquitectura en grande, con procedimiento completo, casillas y botón de imprimir/PDF |

## Recursos interactivos

- **Quiz**: 6 preguntas con corrección inmediata y explicación.
- **Convertidor binario / hexadecimal / decimal** en vivo, con agrupación en nibbles.
- **Editor de recursos**: crea preguntas, se guardan en `localStorage` y se descargan en JSON.
- **Checklist** por materia con estado guardado en el navegador.
- **Acordeón** accesible (`aria-expanded`) para los ejercicios.
- **Tema papel / noche** con variables CSS.

## Markdown dentro de la app

Los `.md` de `src/content/` se importan con `?raw` y se renderizan con `marked`.
`src/lib/markdown.ts` expone:

- `parseMarkdown(md)` → HTML
- `extraerEnlaces(md)` → enlaces `[texto](url)` y URLs sueltas, sin duplicados
- `primerTitulo(md)` / `quitarPrimerTitulo(md)`
- `resumen(md, fallback)` → título, número de palabras y enlaces

Para añadir un documento: copia el `.md` a `src/content/` y agrégalo a `src/content/index.ts`.

## Estructura

```
aula/
  index.html
  vite.config.js
  tsconfig.json
  src/
    main.tsx
    App.tsx                  router y navegación
    styles/
      _tokens.scss           variables del tema
      _base.scss
      _layout.scss
      _components.scss
      main.scss
    components/              Card, Badge, Checklist, CuentaAtras, Convertidor, Quiz,
                             EditorRecursos, Markdown, Acordeon
    pages/                   Inicio, Calculo, Arquitectura, Algebra, Recursos, Documentos
    data/
      tipos.ts               tipos compartidos
      contenido.ts           contenido educativo tipado
    content/                 documentos .md + índice
    lib/markdown.ts          parser de Markdown
  cli/                       herramienta Python para pasar Markdown a HTML con el tema papercraft
```

## CLI (opcional)

`cli/aula.py` convierte Markdown en HTML con el mismo estilo papercraft:

```bash
python cli/aula.py render guia.md
python cli/aula.py index carpeta
```

## Licencia

Uso personal.
