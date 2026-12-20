# Aula

Contenido educativo interactivo hecho con **React + Vite + SCSS**. Nació para el semestre 2026-2 de
Ingeniería de Sistemas (UNAD): reúne el estado de las materias, las entregas abiertas, los guiones, los
ejercicios y recursos para practicar.

## Correr

```bash
bun install        # o npm install
bun run dev        # http://127.0.0.1:5199
bun run build      # build a dist/
```

## Páginas

| Ruta | Qué muestra |
|---|---|
| `#/` | Inicio: notas de las 7 materias, pendientes de diciembre y cuenta atrás |
| `#/calculo` | Cálculo Fase 3: enunciado del literal E, guion del video, enlaces de GeoGebra y checklist |
| `#/arquitectura` | Arquitectura Tarea 3: los 5 temas y los 16 ejercicios con su solución |
| `#/algebra` | Guía de álgebra binaria y hexadecimal + convertidor en vivo |
| `#/recursos` | Quiz de práctica y editor para crear tus propios recursos |

## Recursos interactivos

- **Quiz**: 6 preguntas con corrección inmediata y explicación.
- **Convertidor binario / hexadecimal / decimal** en vivo, con agrupación en nibbles.
- **Editor de recursos**: crea preguntas, se guardan en `localStorage` y se descargan en JSON.
- **Checklist** por materia con estado guardado en el navegador.
- **Tema papel / noche** con variables CSS.

## Estructura

```
aula/
  index.html
  vite.config.js
  src/
    main.jsx
    App.jsx                  router y navegación
    styles/
      _tokens.scss           variables del tema
      _base.scss
      _layout.scss
      _components.scss
      main.scss
    components/              Card, Badge, Checklist, CuentaAtras, Convertidor, Quiz, EditorRecursos
    pages/                   Inicio, Calculo, Arquitectura, Algebra, Recursos
    data/contenido.js        el contenido educativo
  cli/                       herramienta Python para pasar Markdown a HTML con el tema papercraft
  public/
```

## CLI (opcional)

`cli/aula.py` convierte Markdown en HTML con el mismo estilo papercraft:

```bash
python cli/aula.py render guia.md
python cli/aula.py index carpeta
```

## Licencia

Uso personal.
