import { QUIZ } from "../data/contenido.js";
import Card from "../components/Card.jsx";
import Quiz from "../components/Quiz.jsx";
import EditorRecursos from "../components/EditorRecursos.jsx";

export default function Recursos() {
  return (
    <>
      <header className="pagehead">
        <div className="pagehead__kicker">Recursos interactivos</div>
        <h1>Jugar y crear</h1>
        <p>
          Quiz de práctica para repasar antes de grabar y una herramienta para crear tus propios recursos: se
          guardan en este navegador y los puedes descargar en JSON.
        </p>
      </header>

      <Card title="Quiz de práctica" kicker="6 preguntas" tone="accent">
        <Quiz preguntas={QUIZ} />
      </Card>

      <Card title="Crear recursos" kicker="Editor" tone="teal" style={{ marginTop: 20 }}>
        <EditorRecursos />
      </Card>
    </>
  );
}
