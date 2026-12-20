import { useEffect, useState } from "react";
import type { RecursoCreado } from "../data/tipos";
import Quiz from "./Quiz";

const CLAVE = "aula:recursos";

interface Formulario {
  q: string;
  a: string;
  b: string;
  c: string;
  d: string;
  ok: number;
  why: string;
}

const VACIO: Formulario = { q: "", a: "", b: "", c: "", d: "", ok: 0, why: "" };

/** Crea preguntas propias, las guarda en localStorage y deja jugarlas. */
export default function EditorRecursos() {
  const [recursos, setRecursos] = useState<RecursoCreado[]>([]);
  const [form, setForm] = useState<Formulario>(VACIO);
  const [jugando, setJugando] = useState<number | null>(null);

  useEffect(() => {
    try {
      setRecursos(JSON.parse(localStorage.getItem(CLAVE) || "[]") as RecursoCreado[]);
    } catch {
      setRecursos([]);
    }
  }, []);

  function guardar(lista: RecursoCreado[]) {
    setRecursos(lista);
    localStorage.setItem(CLAVE, JSON.stringify(lista));
  }

  function crear() {
    const ops = [form.a, form.b, form.c, form.d].map((x) => x.trim()).filter(Boolean);
    if (!form.q.trim() || ops.length < 2) return;
    const recurso: RecursoCreado = {
      id: Date.now(),
      q: form.q.trim(),
      opts: ops,
      ok: Math.min(form.ok, ops.length - 1),
      why: form.why.trim(),
    };
    guardar([recurso, ...recursos]);
    setForm(VACIO);
  }

  function borrar(id: number) {
    guardar(recursos.filter((r) => r.id !== id));
    if (jugando === id) setJugando(null);
  }

  function descargar() {
    const blob = new Blob([JSON.stringify(recursos, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "recursos-aula.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const set = (k: keyof Formulario) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: k === "ok" ? Number(e.target.value) : e.target.value });

  return (
    <>
      <div className="editor">
        <div>
          <label htmlFor="r-q">Pregunta</label>
          <input id="r-q" value={form.q} onChange={set("q")} placeholder="¿Cuánto es 1111₂ en hexadecimal?" />
        </div>
        <div className="grid grid--2">
          <div>
            <label htmlFor="r-a">Opción 1</label>
            <input id="r-a" value={form.a} onChange={set("a")} />
          </div>
          <div>
            <label htmlFor="r-b">Opción 2</label>
            <input id="r-b" value={form.b} onChange={set("b")} />
          </div>
          <div>
            <label htmlFor="r-c">Opción 3</label>
            <input id="r-c" value={form.c} onChange={set("c")} />
          </div>
          <div>
            <label htmlFor="r-d">Opción 4</label>
            <input id="r-d" value={form.d} onChange={set("d")} />
          </div>
        </div>
        <div className="grid grid--2">
          <div>
            <label htmlFor="r-ok">Correcta</label>
            <select id="r-ok" value={form.ok} onChange={set("ok")}>
              <option value={0}>Opción 1</option>
              <option value={1}>Opción 2</option>
              <option value={2}>Opción 3</option>
              <option value={3}>Opción 4</option>
            </select>
          </div>
          <div>
            <label htmlFor="r-why">Explicación (opcional)</label>
            <input id="r-why" value={form.why} onChange={set("why")} />
          </div>
        </div>
        <div className="row">
          <button className="btn" onClick={crear} type="button">
            Añadir recurso
          </button>
          <button className="btn btn--ghost btn--sm" onClick={descargar} type="button" disabled={!recursos.length}>
            Descargar JSON
          </button>
        </div>
      </div>

      <hr />

      {recursos.length === 0 && (
        <p className="muted">Todavía no has creado recursos. Los que crees se guardan en este navegador.</p>
      )}

      {recursos.map((r) => (
        <div className="card card--flat editar-item" key={r.id}>
          <div className="card__head">
            <strong>{r.q}</strong>
            <div className="row">
              <button className="btn btn--teal btn--sm" onClick={() => setJugando(jugando === r.id ? null : r.id)}>
                {jugando === r.id ? "Cerrar" : "Jugar"}
              </button>
              <button className="btn btn--ghost btn--sm" onClick={() => borrar(r.id)}>
                Borrar
              </button>
            </div>
          </div>
          {jugando === r.id && <Quiz preguntas={[{ q: r.q, opts: r.opts, ok: r.ok, why: r.why }]} />}
        </div>
      ))}
    </>
  );
}
