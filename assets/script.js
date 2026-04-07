const board = document.getElementById("chessboard");
const statusText = document.getElementById("status");

let boardState = [];
let selected = null;
let turn = "w";
let history = [];
let playerColor = null;

const pieceSymbols = {
  w: {
    K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
  },
  b: {
    K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟",
  },
};

function chooseSide(color) {
  playerColor = color;
  resetGame();
  statusText.innerText = `You are playing as ${color === "w" ? "White" : "Black"}`;
}

function resetGame() {
  selected = null;
  turn = "w";
  history = [];
  boardState = createInitialBoard();
  renderBoard();
}

function undoMove() {
  if (history.length > 0) {
    boardState = history.pop();
    turn = turn === "w" ? "b" : "w";
    renderBoard();
  }
}

function createInitialBoard() {
  const empty = () => Array(8).fill(null);
  const board = [];

  board.push([
    { type: "R", color: "b" }, { type: "N", color: "b" }, { type: "B", color: "b" },
    { type: "Q", color: "b" }, { type: "K", color: "b" }, { type: "B", color: "b" },
    { type: "N", color: "b" }, { type: "R", color: "b" },
  ]);

  board.push(Array(8).fill({ type: "P", color: "b" }));

  for (let i = 0; i < 4; i++) board.push(empty());

  board.push(Array(8).fill({ type: "P", color: "w" }));

  board.push([
    { type: "R", color: "w" }, { type: "N", color: "w" }, { type: "B", color: "w" },
    { type: "Q", color: "w" }, { type: "K", color: "w" }, { type: "B", color: "w" },
    { type: "N", color: "w" }, { type: "R", color: "w" },
  ]);

  return board;
}

function renderBoard() {
  board.innerHTML = "";

  const displayBoard = playerColor === "b" ? [...boardState].reverse() : boardState;

  displayBoard.forEach((row, i) => {
    const actualRow = playerColor === "b" ? 7 - i : i;
    row.forEach((cell, j) => {
      const actualCol = playerColor === "b" ? 7 - j : j;
      const square = document.createElement("div");
      square.className = "square " + ((i + j) % 2 === 0 ? "white" : "black");
      square.dataset.row = actualRow;
      square.dataset.col = actualCol;

      if (cell) {
        const piece = document.createElement("div");
        piece.className = "piece";
        piece.innerText = pieceSymbols[cell.color][cell.type];
        square.appendChild(piece);
      }

      square.onclick = () => handleSquareClick(actualRow, actualCol);
      board.appendChild(square);
    });
  });
}

function handleSquareClick(row, col) {
  const piece = boardState[row][col];

  if (selected) {
    if (movePiece(selected.row, selected.col, row, col)) {
      selected = null;
      renderBoard();
    } else if (piece && piece.color === turn) {
      selected = { row, col };
    } else {
      selected = null;
    }
  } else if (piece && piece.color === turn) {
    selected = { row, col };
  }
}

function movePiece(fromRow, fromCol, toRow, toCol) {
  const piece = boardState[fromRow][fromCol];
  const target = boardState[toRow][toCol];

  if (!isValidMove(piece, fromRow, fromCol, toRow, toCol)) return false;

  // Save board state
  history.push(JSON.parse(JSON.stringify(boardState)));

  boardState[toRow][toCol] = piece;
  boardState[fromRow][fromCol] = null;
  turn = turn === "w" ? "b" : "w";
  return true;
}

function isValidMove(piece, fromRow, fromCol, toRow, toCol) {
  if (!piece || piece.color !== turn) return false;
  if (fromRow === toRow && fromCol === toCol) return false;

  const dx = toCol - fromCol;
  const dy = toRow - fromRow;
  const absDx = Math.abs(dx);
  const absDy = Math.abs(dy);

  const direction = piece.color === "w" ? -1 : 1;
  const target = boardState[toRow][toCol];

  // Prevent capturing same color
  if (target && target.color === piece.color) return false;

  switch (piece.type) {
    case "P":
      if (dx === 0 && !target) {
        if (dy === direction) return true;
        if ((piece.color === "w" && fromRow === 6 || piece.color === "b" && fromRow === 1) && dy === 2 * direction && !boardState[fromRow + direction][fromCol]) {
          return true;
        }
      } else if (absDx === 1 && dy === direction && target) {
        return true;
      }
      return false;

    case "R":
      if (dx === 0 || dy === 0) return isPathClear(fromRow, fromCol, toRow, toCol);
      return false;

    case "B":
      if (absDx === absDy) return isPathClear(fromRow, fromCol, toRow, toCol);
      return false;

    case "Q":
      if (dx === 0 || dy === 0 || absDx === absDy) return isPathClear(fromRow, fromCol, toRow, toCol);
      return false;

    case "K":
      return absDx <= 1 && absDy <= 1;

    case "N":
      return (absDx === 2 && absDy === 1) || (absDx === 1 && absDy === 2);

    default:
      return false;
  }
}

function isPathClear(fromRow, fromCol, toRow, toCol) {
  const stepRow = Math.sign(toRow - fromRow);
  const stepCol = Math.sign(toCol - fromCol);
  let r = fromRow + stepRow;
  let c = fromCol + stepCol;
  while (r !== toRow || c !== toCol) {
    if (boardState[r][c]) return false;
    r += stepRow;
    c += stepCol;
  }
  return true;
}

// Auto start with empty board if no color picked
document.addEventListener("DOMContentLoaded", () => {
  if (!playerColor) {
    statusText.innerText = "Choose a side to begin";
  } else {
    resetGame();
  }
});

function saveGame(moves, playerSide, result) {
    fetch('savegame.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: `moves=${encodeURIComponent(JSON.stringify(moves))}&player_side=${playerSide}&result=${result}`
    })
    .then(response => response.json())
    .then(data => {
      if (data.status === 'success') {
        console.log('Game saved successfully');
      } else {
        console.error('Error saving game:', data.message);
      }
    })
    .catch(error => {
      console.error('Fetch error:', error);
    });
  }
  