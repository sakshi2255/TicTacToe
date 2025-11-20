
(() => {
  const board = document.getElementById('board');
  const status = document.getElementById('status');
  const playerSpan = document.getElementById('player');
  const restartBtn = document.getElementById('restart');
  const aiBtn = document.getElementById('ai');
  const resultOverlay = document.getElementById('resultOverlay');
  const resultTitle = document.getElementById('resultTitle');
  const playAgain = document.getElementById('playAgain');

  let state = { board: Array(9).fill(''), currentPlayer: 'X', gameOver:false, result:'' };
  let vsAI = (board.dataset.mode === 'ai');
  const player1 = board.dataset.p1 || 'Player 1';
  const player2 = board.dataset.p2 || (vsAI ? 'Computer' : 'Player 2');

  function render() {
    state.board.forEach((v, i) => {
      const cell = board.querySelector(`[data-index='${i}']`);
      cell.textContent = v;
      cell.classList.toggle('x', v === 'X');
      cell.classList.toggle('o', v === 'O');
    });
    playerSpan.textContent = state.currentPlayer === 'X' ? player1 : player2;
    status.textContent = state.gameOver ? state.result : `Current: ${state.currentPlayer === 'X' ? player1 : player2}`;
  }

  function checkWinner(b) {
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (const [a,b1,c] of lines) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
    }
    if (b.every(x => x)) return 'Draw';
    return null;
  }

  function endGame(winner) {
    state.gameOver = true;
    if (winner === 'Draw') {
      state.result = "It's a Tie!";
      resultTitle.textContent = "🤝 It's a Tie!";
    } else {
      const winnerName = winner === 'X' ? player1 : player2;
      state.result = `${winnerName} wins!`;
      resultTitle.textContent = `🏆 ${winnerName} Wins!`;
    }
    resultOverlay.classList.add('show');
  }

  function aiMove() {
    const b = state.board;
    const order = [4,0,2,6,8,1,3,5,7];
    for (const i of order) {
      if (!b[i]){
        b[i] = 'O';
        break;
      }
    }
    const winner = checkWinner(b);
    if (winner) endGame(winner);
    else state.currentPlayer = 'X';
  }

  function cellClick(e) {
    const idx = Number(e.currentTarget.dataset.index);
    if (state.gameOver || state.board[idx]) return;
    state.board[idx] = state.currentPlayer;
    const winner = checkWinner(state.board);
    if (winner) endGame(winner);
    else {
      state.currentPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
      if (vsAI && state.currentPlayer === 'O') {
        aiMove();
      }
    }
    render();
  }

  board.querySelectorAll('.cell').forEach(c => c.addEventListener('click', cellClick));
  restartBtn.addEventListener('click', () => {
    state = { board: Array(9).fill(''), currentPlayer:'X', gameOver:false, result:'' };
    resultOverlay.classList.remove('show');
    render();
  });
  aiBtn.addEventListener('click', () => {
    vsAI = !vsAI;
    aiBtn.textContent = vsAI ? 'Play vs Human' : 'Play vs Simple AI';
    // toggle player2 name if switched
    render();
  });

  playAgain.addEventListener('click', () => {
    restartBtn.click();
    resultOverlay.classList.remove('show');
  });

  render();
})();
