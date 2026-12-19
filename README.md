# Aula

Convierte archivos Markdown en páginas HTML con estilo **papercraft** (papel crema, azul marino,
terracota y mostaza) y las deja solas: el CSS va incrustado en el HTML, sin dependencias.

Nació para las guías de estudio de la UNAD: ejercicios, guiones y textos de foro que antes se veían
como Markdown plano en el navegador.

## Requisitos

- Python 3.10+
- `markdown` (`python -m pip install markdown`)

## Uso

```bash
# Renderizar un .md al lado, con el mismo nombre y extensión .html
python aula.py render guia.md

# Elegir salida y título
python aula.py render guia.md --salida Guia_Bonita.html --titulo "Mi guía"

# Índice de una carpeta con los .html que haya
python aula.py index .

# Versión
python aula.py --version
```

El título por defecto es el primer `# Título` del Markdown.

## Qué hace con el Markdown

| Markdown | HTML |
|---|---|
| `# Título` | encabezado principal |
| `## Sección` | sección con viñeta terracota |
| tablas `| a | b |` | tabla con encabezado |
| ``` bloques ``` | recuadro de código con borde punteado |
| `> cita` | recuadro mostaza |
| `**negrita**`, `*cursiva*`, `[enlace](url)` | igual |

## Estructura

```
aula/
  aula.py              CLI (render, index)
  tema/papercraft.css  el tema visual
  pruebas/test_aula.py prueba de humo
  README.md
```

## Probar

```bash
python -m unittest discover -s pruebas -v
```

## Licencia

Uso personal.
