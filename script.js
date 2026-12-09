const cells = Array.from(document.querySelectorAll("[data-cell-index]"));
const gameStatus = document.querySelector("#game-status");
const turnSymbol = document.querySelector("#turn-symbol");
const turnCopy = document.querySelector("#turn-copy");
const restartButton = document.querySelector("#restart-round");
const resetScoresButton = document.querySelector("#reset-scores");
const scoreX = document.querySelector("#score-x");
const scoreO = document.querySelector("#score-o");
const scoreDraws = document.querySelector("#score-draws");
const SCORE_STORAGE_KEY = "xo-studio-scores-v1";
function loadScores() {
  try {
    const savedScores = JSON.parse(localStorage.getItem(SCORE_STORAGE_KEY) || "null");
    if (savedScores && [savedScores.X, savedScores.O, savedScores.draws].every(Number.isInteger)) {
      return { X: Math.max(0, savedScores.X), O: Math.max(0, savedScores.O), draws: Math.max(0, savedScores.draws) };
    }
  } catch (error) {
    // The game still works when browser storage is unavailable.
  }
  return { X: 0, O: 0, draws: 0 };
}
let scores = loadScores();

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraws.textContent = scores.draws;
  try {
    localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(scores));
  } catch (error) {
    // Keep the current session playable if storage is blocked.
  }
}
const boardState = Array(9).fill("");
let activeMark = "X";
let roundLocked = false;

function showTurn() {
  turnSymbol.textContent = activeMark;
  turnCopy.textContent = "to play";
  gameStatus.textContent = "Player " + activeMark + ", make your move.";
}

const WINNING_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function getWinningPattern() {
  return WINNING_PATTERNS.find((pattern) => {
    const [a, b, c] = pattern;
    return boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c];
  }) || null;
}

function selectCell(index) {
  const cell = cells[index];
  if (!cell || roundLocked || boardState[index]) return;

  boardState[index] = activeMark;
  cell.textContent = activeMark;
  cell.classList.add("mark-" + activeMark.toLowerCase());
  cell.disabled = true;
  cell.setAttribute("aria-pressed", "true");
  const winningPattern = getWinningPattern();
  if (winningPattern) {
    roundLocked = true;
    winningPattern.forEach((winningIndex) => cells[winningIndex].classList.add("is-winning"));
    scores[activeMark] += 1;
    updateScores();
    gameStatus.textContent = "Player " + activeMark + " wins the round!";
    cells.forEach((square) => { square.disabled = true; });
    return;
  }
  if (boardState.every(Boolean)) {
    roundLocked = true;
    scores.draws += 1;
    updateScores();
    gameStatus.textContent = "It's a draw. Start another round?";
    cells.forEach((square) => { square.disabled = true; });
    return;
  }
  activeMark = activeMark === "X" ? "O" : "X";
  showTurn();
}

function resetRound() {
  boardState.fill("");
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("mark-x", "mark-o", "is-winning");
    cell.setAttribute("aria-pressed", "false");
  });
  roundLocked = false;
  activeMark = "X";
  showTurn();
}

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => selectCell(index));
});
restartButton.addEventListener("click", resetRound);`r`nresetScoresButton.addEventListener("click", () => {`r`n  scores = { X: 0, O: 0, draws: 0 };`r`n  updateScores();`r`n  gameStatus.textContent = "Scores reset. Keep playing!";`r`n});
showTurn();

updateScores();
