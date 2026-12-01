const symbols = ["✦", "☼", "❋", "♜", "☾", "⚑"];
const board = document.querySelector("#board");
const attemptsNode = document.querySelector("#attempts");
const timerNode = document.querySelector("#timer");
const statusNode = document.querySelector("#status");
const restartButton = document.querySelector("#restart");
let state;
let timerId = null;
let revealId = null;

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function formatTime(seconds) {
  return String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
}
function draw() {
  board.replaceChildren();
  state.cards.forEach((card, index) => {
    const button = document.createElement("button");
    button.className = "card" + (card.matched ? " matched" : "");
    button.type = "button";
    button.dataset.index = String(index);
    button.textContent = card.revealed || card.matched ? card.symbol : "?";
    button.setAttribute("aria-label", card.matched ? "Pareja encontrada: " + card.symbol : card.revealed ? "Carta " + (index + 1) + ": " + card.symbol : "Carta oculta " + (index + 1));
    button.setAttribute("aria-pressed", String(card.revealed || card.matched));
    button.disabled = card.matched;
    board.append(button);
  });
  attemptsNode.textContent = String(state.attempts);
  timerNode.textContent = formatTime(state.seconds);
}
function stopTimers() {
  if (timerId !== null) window.clearInterval(timerId);
  if (revealId !== null) window.clearTimeout(revealId);
  timerId = null;
  revealId = null;
}
function startGame() {
  stopTimers();
  state = {cards: shuffle([...symbols, ...symbols]).map((symbol, id) => ({id, symbol, revealed: false, matched: false})), selected: [], attempts: 0, seconds: 0, locked: false};
  statusNode.textContent = "Encuentra las seis parejas.";
  timerId = window.setInterval(() => { state.seconds += 1; timerNode.textContent = formatTime(state.seconds); }, 1000);
  draw();
}
board.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button || state.locked) return;
  const index = Number(button.dataset.index);
  const card = state.cards[index];
  if (!card || card.revealed || card.matched) return;
  card.revealed = true;
  state.selected.push(index);
  draw();
  if (state.selected.length < 2) return;
  state.attempts += 1;
  const [first, second] = state.selected.map((i) => state.cards[i]);
  if (first.symbol === second.symbol) {
    first.matched = true;
    second.matched = true;
    state.selected = [];
    statusNode.textContent = "¡Pareja encontrada!";
    if (state.cards.every((item) => item.matched)) {
      stopTimers();
      statusNode.textContent = "¡Completaste la memoria en " + state.attempts + " intentos!";
    }
    draw();
    return;
  }
  state.locked = true;
  statusNode.textContent = "No coinciden. Observa y prueba otra vez.";
  revealId = window.setTimeout(() => {
    first.revealed = false;
    second.revealed = false;
    state.selected = [];
    state.locked = false;
    revealId = null;
    draw();
  }, 750);
  draw();
});
restartButton.addEventListener("click", startGame);
startGame();
