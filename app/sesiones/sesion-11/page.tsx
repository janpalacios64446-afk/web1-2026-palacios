import Link from 'next/link';

export const metadata = { title: 'TypeScript · Sesión 11' };

const examples = [
  {
    title: 'Empieza tratando la respuesta como unknown',
    body: 'Los datos que llegan de una API no son confiables solo porque el servidor respondió. Primero se comprueba su forma y sus tipos.',
    code: 'const raw: unknown = await response.json();\nconst data = parseResponse(raw);',
  },
  {
    title: 'Usa una guarda de tipo',
    body: 'isRecord comprueba que el valor no sea null y que sea un objeto. Después de esa comprobación se pueden revisar sus propiedades.',
    code: 'function isRecord(value: unknown): value is Record<string, unknown> {\n  return typeof value === "object" && value !== null;\n}',
  },
  {
    title: 'Valida los elementos del DOM',
    body: 'querySelector puede no encontrar el elemento. requireElement detecta ese caso al iniciar y lanza un error descriptivo.',
    code: 'const element = document.querySelector<T>(selector);\nif (element === null) {\n  throw new Error("Falta el elemento requerido");\n}\nreturn element;',
  },
];

export default function TypeScriptSession() {
  return (
    <main className="content-page">
      <Link className="back-link" href="/sesiones">← Volver a las sesiones</Link>
      <p className="eyebrow">SESIÓN 11 · TIPOS Y VALIDACIÓN</p>
      <h1>Datos externos,<br /><em>comprobados.</em></h1>
      <p className="intro">
        En la trivia, TypeScript ayuda a validar la respuesta de una API y a comprobar que los controles de la página existan antes de usarlos.
      </p>
      <div className="rule-list">
        {examples.map((example) => (
          <article key={example.title}>
            <span>TS</span>
            <div>
              <h2>{example.title}</h2>
              <p>{example.body}</p>
              <pre className="code-sample"><code>{example.code}</code></pre>
            </div>
          </article>
        ))}
      </div>
      <p className="note">
        En el archivo de práctica, <code>response.ok</code> verifica el estado HTTP; <code>parseResponse</code> valida la estructura del JSON.
      </p>
      <Link className="button" href="/practicas/trivia/index.html">Abrir la práctica interactiva de trivia ↗</Link>
    </main>
  );
}
