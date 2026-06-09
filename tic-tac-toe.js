console.log('Tic Tac Toe');

/**
 * Gameboard
 * - getBoard: return board
 * - playMarker(row, column, player): mark that the player played in row,column
 */
function Gameboard() {
  const rows = 3;
  const columns = rows; // tic tac toe boards are usually squares
  const board = [];

  // initialize board
  for (let i = 0; i < rows; i++) {
    board[i] = []
    for (let j = 0; j < columns; j++) {
      board[i].push(0);
    }
  }

  const getBoard = () => board;

  const placeMarker = (row, column, player) => {
    if (!board[row][column]) {
      board[row][column] = player;
      return true;
    } else {
      return false
    }
  };

  return { getBoard, placeMarker };
}

const gameboard = Gameboard();
