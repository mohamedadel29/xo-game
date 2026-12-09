const cells = Array.from(document.querySelectorAll("[data-cell-index]"));
const gameStatus = document.querySelector("#game-status");
const turnSymbol = document.querySelector("#turn-symbol");
const turnCopy = document.querySelector("#turn-copy");
const restartButton = document.querySelector("#restart-round");
const boardState = Array(9).fill("");
let activeMark = "X";
let roundLocked = false;

function showTurn() {
  turnSymbol.textContent = activeMark;
  turnCopy.textContent = "to play";
  gameStatus.textContent = "Player " + activeMark + ", make your move.";
}

function getWinningPattern() {
  return null;
}

function selectCell(index) {
  const cell = cells[index];
  if (!cell || roundLocked || boardState[index]) return;

  boardState[index] = activeMark;
  cell.textContent = activeMark;
  cell.classList.add("mark-" + activeMark.toLowerCase());
  cell.disabled = true;
  cell.setAttribute("aria-pressed", "true");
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
restartButton.addEventListener("click", resetRound);
showTurn();
