const board = document.getElementById("board");
const resetBtn = document.getElementById("resetBtn");
const COLS = 3;
const ROWS = 3;

let turn = "X";
let cells = [];
let gameOver = false;

board.style.setProperty('--cols', COLS);
board.style.setProperty('--rows', ROWS);

initBoard();

function initBoard() {
  for (let r = 0; r < ROWS; r++) {
    const row = [];
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      board.appendChild(cell);
      row.push(cell);

      cell.addEventListener("click", () => {
        if (gameOver) return; 
        if (cell.textContent === "X" || cell.textContent === "O") return; 

        cell.textContent = turn;
        checkWin(); 
        if (gameOver) return; 

        if (turn === "X") turn = "O"; else turn = "X";
      });
    }
    cells.push(row); 
  }
}

function checkWin() {
  
  for (let r = 0; r < ROWS; r++) {
    const a = cells[r][0].textContent;
    const b = cells[r][1].textContent;
    const c = cells[r][2].textContent;
    if (a !== "" && a === b && b === c) {
      endGame("WIN");
      return;
    }
  }

  for (let c = 0; c < COLS; c++) {
    const d = cells[0][c].textContent;
    const e = cells[1][c].textContent;
    const f = cells[2][c].textContent;
    if (d !== "" && d === e && e === f) {
      endGame("WIN");
      return;
    }
  }

  if (
    cells[0][0].textContent !== "" &&
    cells[0][0].textContent === cells[1][1].textContent &&
    cells[1][1].textContent === cells[2][2].textContent
  ) {
    endGame(`WIN`);
    return;
  }

  if (
    cells[0][2].textContent !== "" &&
    cells[0][2].textContent === cells[1][1].textContent &&
    cells[1][1].textContent === cells[2][0].textContent
  ) {
    endGame(`WIN`);
    return;
  }

  let filled = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (cells[r][c].textContent !== "") filled++;
    }
  }
  if (filled === ROWS * COLS) {
    endGame("DRAW!");
  }
}

function endGame(message){
  gameOver = true;

  const winBoard = document.createElement('div');
  winBoard.classList.add('winBoard');
  winBoard.textContent = message;
  board.appendChild(winBoard);

  resetBtn.disabled = false;
}

resetBtn.addEventListener("click", ()=>{
  location.reload();
});
