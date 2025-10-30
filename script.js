const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let running = true;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

cells.forEach(cell => cell.addEventListener("click", handleClick));

function handleClick(e) {
  const index = e.target.getAttribute("data-index");
  if (board[index] !== "" || !running) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWinner()) {
    updateStatus(`🏆 Player ${currentPlayer} wins!`);
    running = false;
  } else if (!board.includes("")) {
    updateStatus("🤝 It's a draw!");
    running = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus(`Player ${currentPlayer}'s turn`);
  }
}

function checkWinner() {
  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      highlightWinner(pattern);
      return true;
    }
    return false;
  });
}

function highlightWinner(pattern) {
  pattern.forEach(i => cells[i].classList.add("winner"));
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  running = true;
  currentPlayer = "X";
  updateStatus("Player X's turn");
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winner");
  });
}

function updateStatus(message) {
  statusText.classList.add("fade");
  setTimeout(() => {
    statusText.textContent = message;
    statusText.classList.remove("fade");
  }, 150);
}
