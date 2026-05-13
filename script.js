const boardElement = document.getElementById('chessboard');
let selectedSquare = null;

const initialBoard = [
    ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'],
    ['♟', '♟', '♟', '♟', '♟', '♟', '♟', '♟'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['♙', '♙', '♙', '♙', '♙', '♙', '♙', '♙'],
    ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖']
];

function createBoard() {
    boardElement.innerHTML = '';
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.createElement('div');
            square.classList.add('square');
            square.classList.add((row + col) % 2 === 0 ? 'white' : 'black');
            square.dataset.row = row;
            square.dataset.col = col;
            
            const piece = initialBoard[row][col];
            if (piece) {
                const pieceSpan = document.createElement('span');
                pieceSpan.classList.add('piece');
                pieceSpan.textContent = piece;
                square.appendChild(pieceSpan);
            }

            square.addEventListener('click', () => handleSquareClick(square));
            boardElement.appendChild(square);
        }
    }
}

function handleSquareClick(square) {
    if (selectedSquare) {
        // If clicking same square, deselect
        if (selectedSquare === square) {
            square.classList.remove('selected');
            selectedSquare = null;
            return;
        }

        // Move piece
        const piece = selectedSquare.querySelector('.piece');
        if (piece) {
            square.innerHTML = '';
            square.appendChild(piece);
            selectedSquare.classList.remove('selected');
            selectedSquare = null;
            
            // Toggle active player (visual only for now)
            document.querySelectorAll('.player').forEach(p => p.classList.toggle('active'));
        }
    } else {
        // Select piece
        if (square.querySelector('.piece')) {
            square.classList.add('selected');
            selectedSquare = square;
        }
    }
}

function resetGame() {
    createBoard();
}

createBoard();
