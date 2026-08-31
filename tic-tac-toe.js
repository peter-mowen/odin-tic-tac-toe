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

  const initializeBoard = () => {
    for (let i = 0; i < rows; i++) {
      board[i] = []
      for (let j = 0; j < columns; j++) {
        board[i].push(0);
      }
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

  initializeBoard();

  return { initializeBoard, getBoard, placeMarker, printBoard };
}

function GameController(
  playerOneName = "Player One",
  playerTwoName = "Player Two"
) {
  const gameboard = Gameboard();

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

  let activePlayer = null;
  let gameOver = null;
  let gameTied = null;

  const initializeGameController = () => {
    activePlayer = players[0];

    gameOver = false;
    gameTied = false;
  }

  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  }

  const getActivePlayer = () => activePlayer;

  const printNewRound = () => {
    if (!gameOver) {
      console.log(`${activePlayer.name}'s turn`);
    }
    gameboard.printBoard();
  }

  const rowWinConditionMet = (board) => {
    let winConditionMet = false;

    for (let i = 0; i < board.length; i++) {
      const row = board[i];
      winConditionMet = row.every(cell => (row[0] != 0)&&(cell === row[0]));
      if (winConditionMet) {
        break;
      }
    }

    return winConditionMet;
  }

  const columnWinConditionMet = (board) => {
    const transpose = board[0].map((_, colIndex) => board.map(row => row[colIndex]));
    return rowWinConditionMet(transpose);;
  }

  diagonalWinConditionMet = (board) => {
    return mainDiagonalWinConditionMet(board) ||
           antidiagonalWinConditionMet(board);
  }

  mainDiagonalWinConditionMet = (board) => {
    let winConditionMet = true;
    const topLeftCellValue = board[0][0];
    if (topLeftCellValue === 0) {
      // no marker in top left cell, so no winner yet
      winConditionMet = false;
    } else {
      for (let i = 1; i < board.length; i++) {
        if (topLeftCellValue != board[i][i]) {
          winConditionMet = false;
          break;
        }
      }
    }

    return winConditionMet;
  }

  antidiagonalWinConditionMet = (board) => {
    const rotate90 = board[0].map((val, index) => board.map(row => row[index]).reverse());
    return mainDiagonalWinConditionMet(rotate90);
  }

  // call this after checking for every other win condition
  const tieConditionMet = (board) => {
    let tied = true;

    for (let i = 0; i < board.length; i++) {
      const row = board[i];
      for (j = 0; j < row.length; j++) {
        if (board[i][j] === 0) {
          tied = false;
          break;
        }
      }
    }
    gameTied = tied;
    return gameTied;
  }

  const winConditionMet = () => {
    const board = gameboard.getBoard();
    if (rowWinConditionMet(board) ||
        columnWinConditionMet(board) ||
        diagonalWinConditionMet(board) ||
        tieConditionMet(board)
      ) {
      winningPlayer = activePlayer.name;
      gameOver = true;
      return true;
    }
  }

  const playRound = (row, column) => {

    if (gameOver) {
      console.log(`Game is already over. ${activePlayer.name} won!`);
      return;
    }

    console.log(`${activePlayer.name}'s marker in ${row},${column}`);

    const placedMarker = gameboard.placeMarker(row, column, getActivePlayer().marker);

    if (placedMarker) {
      if (winConditionMet()) {
        gameOver = true;

        if (gameTied) {
          console.log(`It's a tie!`);
        } else {
          console.log(`${activePlayer.name} wins!`);
        }
      } else {
        switchPlayerTurn();
      }
    } else {
      console.log('That square was already occupied. Repeating round.');
    }

    printNewRound();
  }

  const playAgain = () => {
    gameboard.initializeBoard();
    initializeGameController();
  }

  const getGameOver = () => gameOver;
  const getGameTied = () => gameTied;

  initializeGameController();

  printNewRound();

  return {
    switchPlayerTurn,
    getActivePlayer,
    printNewRound,
    playRound,
    playAgain,
    getGameOver,
    getGameTied,
    getBoard: gameboard.getBoard
  };
}

function ScreenController() {
  let game = {};
  const playerTurnDiv = document.getElementById('turn');
  const boardDiv = document.getElementById('board');
  const playBtn = document.getElementById('play-btn');
  const gameDiv = document.querySelector('.game');
  const buttonDiv = document.querySelector('.button-container');
  const playAgainBtn = document.getElementById('btn-play-again');
  const resetBtn = document.getElementById('btn-reset');
  const playerNameForm = document.querySelector('.add-player-names-form')

  playBtn.addEventListener('click', (event) => {
    event.preventDefault();

    const formData = new FormData(playerNameForm, playBtn);

    let playerOneName = formData.get('player-one-name');
    let playerTwoName = formData.get('player-two-name');

    if (!playerOneName) {
      playerOneName = "Player One";
    }

    if (!playerTwoName) {
      playerTwoName = "Player Two";
    }

    game = GameController(playerOneName, playerTwoName);

    playerNameForm.classList.add('hidden');
    gameDiv.classList.remove('hidden');
    updateScreen();
  });

  const updateScreen = () => {
    // clear the board
    boardDiv.textContent = ""

    // get the newest version of the board and player turn
    const board = game.getBoard();
    const player = game.getActivePlayer();

    let playerTurnText = "";
    if (game.getGameOver()) {
      if (game.getGameTied()) {
        playerTurnText = "It's a tie!"
      } else {
        playerTurnText = `${player.name} wins!`;
      }
      buttonDiv.classList.remove('hidden');
    } else {
      playerTurnText = `${player.name}'s turn...`;
    }

    playerTurnDiv.textContent = playerTurnText;

    // Render board squares
    for (let i = 0; i < board.length; i++) {
      const row = board[i];
      for (let j = 0; j < row.length; j++) {
        const cellButton = document.createElement("button");
        cellButton.dataset.id = `${i},${j}`;
        const cellImg = document.createElement("img");
        if (board[i][j] != 0) {
          if (board[i][j] == 1) {
            cellImg.src = "./icons/x.svg";
          } else {
            cellImg.src = "./icons/o.svg";
          }
        }
        cellButton.appendChild(cellImg);
        boardDiv.appendChild(cellButton);
      }
    }
  }

  // Add event listener for the board
  function clickHandlerBoard(e) {
    const cellID = e.target.dataset.id;

    if (!cellID) return;

    const [row, column] = cellID.split(",");

    game.playRound(row, column);

    updateScreen();
  }

  boardDiv.addEventListener("click", clickHandlerBoard);

  function playAgain(event) {
    console.log('Play Again');
    game.playAgain();
    updateScreen();
  }

  playAgainBtn.addEventListener("click", playAgain);

  function resetGame(event) {
    console.log('Reset');

    gameDiv.classList.add('hidden');

    playerNameForm.reset();
    playerNameForm.classList.remove('hidden');
  }

  resetBtn.addEventListener("click", resetGame);
}

ScreenController();
