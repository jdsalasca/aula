"""Prueba de humo de Aula."""

import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import aula  # noqa: E402


class TestRender(unittest.TestCase):
    def test_render_genera_html_con_estilo_y_tabla(self):
        with tempfile.TemporaryDirectory() as d:
            md = Path(d) / "demo.md"
            md.write_text(
                "# Título de prueba\n\n"
                "Texto con **negrita** y una tabla:\n\n"
                "| A | B |\n|---|---|\n| 1 | 2 |\n\n"
                "```\ncodigo()\n```\n",
                encoding="utf-8",
            )
            salida = aula.render(md, None, None, "papercraft")
            html = salida.read_text(encoding="utf-8")
            self.assertIn("<title>Título de prueba</title>", html)
            self.assertIn("<table>", html)
            self.assertIn("<pre>", html)
            self.assertIn("--azul:#1f3a5f", html)  # el CSS quedó incrustado

    def test_titulo_por_defecto(self):
        self.assertEqual(aula.titulo_del_md("intro\n# Hola\nresto", "x"), "Hola")
        self.assertEqual(aula.titulo_del_md("sin titulo", "x"), "x")


if __name__ == "__main__":
    unittest.main()
