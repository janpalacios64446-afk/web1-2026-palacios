interface ApiQuestion { question: string; correct_answer: string; incorrect_answers: string[]; }
interface ApiResponse { response_code: number; results: ApiQuestion[]; }
interface Question { text: string; answer: string; choices: string[]; }
function isRecord(value: unknown): value is Record<string, unknown> { return typeof value === "object" && value !== null; }
function parseResponse(value: unknown): ApiResponse {
  if (!isRecord(value) || typeof value.response_code !== "number" || !Array.isArray(value.results)) throw new Error("La respuesta de la API no tiene la estructura esperada.");
  const results: ApiQuestion[] = value.results.map((entry: unknown) => {
    if (!isRecord(entry) || typeof entry.question !== "string" || typeof entry.correct_answer !== "string" || !Array.isArray(entry.incorrect_answers) || !entry.incorrect_answers.every((answer: unknown) => typeof answer === "string")) throw new Error("Una pregunta de la API tiene datos incompletos.");
    return {question: entry.question, correct_answer: entry.correct_answer, incorrect_answers: entry.incorrect_answers as string[]};
  });
  return {response_code: value.response_code, results};
}
async function fetchQuestions(categoryId: number): Promise<Question[]> {
  const response = await fetch("https://opentdb.com/api.php?amount=5&category=" + encodeURIComponent(String(categoryId)) + "&type=multiple");
  if (!response.ok) throw new Error("La API respondió " + response.status + ".");
  const raw: unknown = await response.json();
  const data = parseResponse(raw);
  if (data.response_code !== 0 || data.results.length === 0) throw new Error("No se recibieron preguntas disponibles.");
  return data.results.map((item) => ({text: decodeEntities(item.question), answer: decodeEntities(item.correct_answer), choices: [...item.incorrect_answers, item.correct_answer].map(decodeEntities)}));
}
function decodeEntities(value: string): string { const node = document.createElement("textarea"); node.innerHTML = value; return node.value; }
function requireElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (element === null) throw new Error("Falta el elemento de interfaz requerido: " + selector);
  return element;
}
const start = requireElement<HTMLButtonElement>("#start");
const category = requireElement<HTMLSelectElement>("#category");
const message = requireElement<HTMLElement>("#message");
const questionNode = requireElement<HTMLElement>("#question");
const summary = requireElement<HTMLElement>("#summary");
let questions: Question[] = [];
let index = 0;
let score = 0;
function render(): void {
  const question = questions[index];
  if (!question) {
    message.textContent = "Partida terminada.";
    questionNode.replaceChildren();
    summary.hidden = false;
    summary.textContent = "¡Buen viaje! Respuestas correctas: " + score + " de " + questions.length + ".";
    return;
  }
  message.textContent = "Pregunta " + (index + 1) + " de " + questions.length + " · Puntaje: " + score;
  questionNode.replaceChildren();
  const heading = document.createElement("h2");
  heading.textContent = question.text;
  questionNode.append(heading);
  for (const choice of question.choices) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => { if (choice === question.answer) score += 1; index += 1; render(); }, {once:true});
    questionNode.append(button);
  }
}
start.addEventListener("click", async () => {
  start.disabled = true;
  summary.hidden = true;
  message.textContent = "Cargando preguntas...";
  try { questions = await fetchQuestions(Number(category.value)); index = 0; score = 0; render(); }
  catch (error: unknown) { message.textContent = error instanceof Error ? error.message + " Intenta de nuevo." : "No se pudo cargar la trivia."; questionNode.replaceChildren(); }
  finally { start.disabled = false; }
});

