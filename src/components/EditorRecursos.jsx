import { useEffect, useState } from "react";
import Quiz from "./Quiz.jsx";

const CLAVE = "aula:recursos";

const VACIO = { q: "", a: "", b: "", c: "", d: "", ok: 0, why: "" };

export default function EditorRecursos() {
  const [recursos, setRecursos] = useState([]);
  const [form, setForm] = useState(VACIO);
  const [jugando, setJugando] = useState(null);

  useEffect(() => {
    try {
      setRecursos(JSON.parse(localStorage.getItem(CLAVE) || "[]"));
    } catch {
      setRecursos([]);
    }
  }, []);

  function guardar(lista) {
    setRecursos(lista);
    localStorage.setItem(CLAVE, JSON.stringify(lista));
  }

  function crear() {
    const ops = [form.a, form.b, form.c, form.d].map((x) => x.trim()).filter(Boolean);
    if (!form.q.trim() || ops.length < 2) return;
    const recurso = {
      id: Date.now(),
      q: form.q.trim(),
      opts: ops,
      ok: Math.min(form.ok, ops.length - 1),
      why: form.why.trim(),
    };
    guardar([recurso, ...recursos]);
    setForm(VACIO);
  }

  function borrar(id) {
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

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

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
            <select id="r-ok" value={form.ok} onChange={(e) => setForm({ ...form, ok: Number(e.target.value) })}>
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
        <p style={{ color: "var(--aula-muted)", fontSize: 14 }}>
          Todavía no has creado recursos. Los que crees se guardan en este navegador.
        </p>
      )}

      {recursos.map((r) => (
        <div className="card card--flat" key={r.id} style={{ marginBottom: 12 }}>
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
