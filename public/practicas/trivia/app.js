const categorySelect = document.querySelector("#category");
const startButton = document.querySelector("#start");
const message = document.querySelector("#message");
const questionBox = document.querySelector("#question");
const summaryBox = document.querySelector("#summary");
let state = {questions: [], index: 0, score: 0, loading: false};
async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("El servicio respondió con estado " + response.status + ".");
  return response.json();
}
function decode(text) {
  const element = document.createElement("textarea");
  element.innerHTML = text;
  return element.value;
}
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
async function loadQuiz() {
  state = {questions: [], index: 0, score: 0, loading: true};
  startButton.disabled = true;
  questionBox.replaceChildren();
  summaryBox.hidden = true;
  message.textContent = "Cargando preguntas...";
  try {
    const category = categorySelect.value;
    const [categoryData, questionData] = await Promise.all([
      getJson("https://opentdb.com/api_category.php"),
      getJson("https://opentdb.com/api.php?amount=5&category=" + encodeURIComponent(category) + "&type=multiple")
    ]);
    if (!Array.isArray(categoryData.trivia_categories) || !Array.isArray(questionData.results) || questionData.results.length === 0) throw new Error("La API no devolvió preguntas utilizables.");
    state.questions = questionData.results.map((item) => {
      if (typeof item.question !== "string" || typeof item.correct_answer !== "string" || !Array.isArray(item.incorrect_answers)) throw new Error("La API devolvió una pregunta con campos incompletos.");
      return {text: decode(item.question), answer: decode(item.correct_answer), choices: shuffle([...item.incorrect_answers, item.correct_answer].map(decode))};
    });
    state.loading = false;
    message.textContent = "Pregunta 1 de " + state.questions.length;
    renderQuestion();
  } catch (error) {
    state.loading = false;
    const detail = error instanceof Error ? error.message : "Error desconocido al consultar la trivia.";
    message.textContent = "No se pudo cargar el juego. " + detail + " Revisa tu conexión e inténtalo de nuevo.";
    questionBox.replaceChildren();
  } finally {
    startButton.disabled = false;
  }
}
function renderQuestion() {
  const current = state.questions[state.index];
  if (!current) return showSummary();
  message.textContent = "Pregunta " + (state.index + 1) + " de " + state.questions.length + " · Puntaje: " + state.score;
  questionBox.replaceChildren();
  const heading = document.createElement("h2");
  heading.textContent = current.text;
  questionBox.append(heading);
  current.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => {
      if (choice === current.answer) state.score += 1;
      state.index += 1;
      renderQuestion();
    }, {once: true});
    questionBox.append(button);
  });
}
function showSummary() {
  message.textContent = "Partida terminada.";
  questionBox.replaceChildren();
  summaryBox.hidden = false;
  summaryBox.replaceChildren();
  const heading = document.createElement("h2");
  heading.textContent = "¡Buen viaje!";
  const result = document.createElement("p");
  result.textContent = "Respuestas correctas: " + state.score + " de " + state.questions.length;
  const again = document.createElement("button");
  again.type = "button";
  again.textContent = "Jugar otra vez";
  again.addEventListener("click", loadQuiz);
  summaryBox.append(heading, result, again);
}
startButton.addEventListener("click", loadQuiz);
