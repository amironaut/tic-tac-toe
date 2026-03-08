const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const modeBtns = document.querySelectorAll('.mode-btn');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameOver = false;
let vsBot = false;
let botTimeout = null;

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

function checkWinner() {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}

function checkDraw() {
    return board.every(cell => cell !== '');
}

function updateStatus(message) {
    status.textContent = message;
}

function getEmptyCells() {
    return board.map((val, i) => val === '' ? i : -1).filter(i => i >= 0);
}

function botMove() {
    const empty = getEmptyCells();
    if (empty.length === 0) return;
    const index = empty[Math.floor(Math.random() * empty.length)];
    const cell = cells[index];
    board[index] = 'O';
    cell.textContent = 'O';
    cell.classList.add('o');
}

function makeMove(index) {
    const cell = cells[index];
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());

    const winner = checkWinner();
    if (winner) {
        gameOver = true;
        updateStatus(vsBot && winner === 'X' ? 'You win!' : `Player ${winner} wins!`);
        return;
    }

    if (checkDraw()) {
        gameOver = true;
        updateStatus('Draw!');
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateStatus(`Player ${currentPlayer}'s turn`);

    if (vsBot && currentPlayer === 'O') {
        botTimeout = setTimeout(() => {
            botMove();
            const winner = checkWinner();
            if (winner) {
                gameOver = true;
                updateStatus('Bot wins!');
                return;
            }
            if (checkDraw()) {
                gameOver = true;
                updateStatus('Draw!');
                return;
            }
            currentPlayer = 'X';
            updateStatus("Your turn");
        }, 400);
    }
}

function handleCellClick(e) {
    const cell = e.target;
    const index = parseInt(cell.getAttribute('data-index'));

    if (board[index] !== '' || gameOver) return;
    if (vsBot && currentPlayer === 'O') return;

    makeMove(index);
}

function resetGame() {
    if (botTimeout) {
        clearTimeout(botTimeout);
        botTimeout = null;
    }
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameOver = false;

    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o');
    });

    updateStatus(vsBot ? "Your turn" : "Player X's turn");
}

function setMode(mode) {
    vsBot = mode === 'bot';
    modeBtns.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-mode') === mode);
    });
    resetGame();
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);

modeBtns.forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.getAttribute('data-mode')));
});
