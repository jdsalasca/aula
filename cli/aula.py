"""Aula — renderiza markdown a páginas HTML con estilo papercraft.

Uso:
    python aula.py render archivo.md [--salida archivo.html] [--titulo "..."] [--tema papercraft]
    python aula.py index carpeta      -> genera indice.html con los .html versionables
    python aula.py --version

El tema CSS vive en tema/ y se incrusta en la salida, para que el HTML funcione
suelto, aunque lo muevas o lo subas a cualquier lado.
"""

from __future__ import annotations

import argparse
import html
import re
import sys
from pathlib import Path

try:
    import markdown
except ImportError:  # pragma: no cover
    sys.exit("Falta el paquete markdown. Instala: python -m pip install markdown")

VERSION = "0.1.0"
HERE = Path(__file__).resolve().parent
TEMA = HERE / "tema" / "papercraft.css"


def titulo_del_md(texto: str, fallback: str) -> str:
    m = re.search(r"^#\s+(.+)$", texto, re.MULTILINE)
    return m.group(1).strip() if m else fallback


def convertir(texto: str) -> str:
    md = markdown.Markdown(
        extensions=["tables", "fenced_code", "sane_lists", "attr_list", "toc"],
        extension_configs={"toc": {"toc_depth": "2-3"}},
    )
    return md.convert(texto)


def render(md_path: Path, salida: Path | None, titulo: str | None, tema: str) -> Path:
    texto = md_path.read_text(encoding="utf-8")
    titulo_final = titulo or titulo_del_md(texto, md_path.stem)
    cuerpo = convertir(texto)
    css_path = HERE / "tema" / f"{tema}.css"
    if not css_path.exists():
        css_path = TEMA
    css = css_path.read_text(encoding="utf-8")
    html_salida = f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(titulo_final)}</title>
<style>
{css}
</style>
</head>
<body>
<div class="hoja">
  <header class="tapa">
    <div class="k">Aula · guía de estudio</div>
    <h1>{html.escape(titulo_final)}</h1>
    <p>Generada desde <code>{html.escape(md_path.name)}</code> con Aula {VERSION}</p>
  </header>
  <main class="contenido">
{cuerpo}
  </main>
  <footer class="pie">
    <span>Aula {VERSION} · tema {html.escape(tema)}</span>
    <a href="../ESTADO.html">Panel de estado</a>
  </footer>
</div>
</body>
</html>
"""
    salida = salida or md_path.with_suffix(".html")
    salida.write_text(html_salida, encoding="utf-8")
    return salida


def indice(carpeta: Path) -> Path:
    htmls = sorted(p.name for p in carpeta.glob("*.html") if p.name != "indice.html")
    items = "\n".join(
        f'<li><a href="{html.escape(n)}">{html.escape(n)}</a></li>' for n in htmls
    )
    css = TEMA.read_text(encoding="utf-8")
    salida = carpeta / "indice.html"
    salida.write_text(
        f"""<!doctype html><html lang="es"><head><meta charset="utf-8">
<title>Índice</title><style>{css}</style></head><body><div class="hoja">
<header class="tapa"><div class="k">Aula · índice</div><h1>Páginas de la carpeta</h1></header>
<main class="contenido"><ul>{items}</ul></main></div></body></html>""",
        encoding="utf-8",
    )
    return salida


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(
        prog="aula", description="Renderiza markdown a HTML con estilo."
    )
    sub = ap.add_subparsers(dest="cmd")

    r = sub.add_parser("render", help="Convierte un .md en un .html con el tema")
    r.add_argument("archivo", type=Path)
    r.add_argument("--salida", "-o", type=Path, default=None)
    r.add_argument("--titulo", default=None)
    r.add_argument("--tema", default="papercraft")

    i = sub.add_parser("index", help="Genera indice.html de una carpeta")
    i.add_argument("carpeta", type=Path)

    ap.add_argument("--version", action="version", version=f"aula {VERSION}")
    args = ap.parse_args(argv)

    if args.cmd == "render":
        if not args.archivo.exists():
            sys.exit(f"No existe: {args.archivo}")
        salida = render(args.archivo, args.salida, args.titulo, args.tema)
        print(f"listo: {salida}")
        return 0
    if args.cmd == "index":
        print(f"listo: {indice(args.carpeta)}")
        return 0

    ap.print_help()
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
