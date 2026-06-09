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

  const printBoard = () => {
    for (let i = 0; i < rows; i++){
      let rowValues = `row ${i}: ${board[i][0]}`;
      for (let j = 1; j < columns; j++) {
        rowValues = `${rowValues} ${board[i][j]}`;
      }
      console.log(rowValues);
    }
  }

  return { getBoard, placeMarker, printBoard };
}

function GameController(
  playerOneName = "Player One",
  playerTwoName = "Player Two"
) {
  const board = Gameboard();

  players = [
    {
      name: playerOneName,
      marker: 1
    },
    {
      name: playerTwoName,
      marker: 2
    }
  ]

  let activePlayer = players[0];

  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  }

  const getActivePlayer = () => activePlayer;

  const printNewRound = () => {
    console.log(`${getActivePlayer().name}'s turn`);
    board.printBoard();
  }

  const playRound = (row, column) => {
    console.log(`${getActivePlayer().name}'s marker in ${row},${column}`);

    const placedMarker = board.placeMarker(row, column, getActivePlayer().marker);

    if (placedMarker) {
      switchPlayerTurn();
      // check for win condition
    } else {
      console.log('That square was already occupied. Repeating round.');
    }

    printNewRound();

    return placedMarker;
  }

  printNewRound();

  return { switchPlayerTurn, getActivePlayer, printNewRound, playRound };
}

const gameController = GameController();
