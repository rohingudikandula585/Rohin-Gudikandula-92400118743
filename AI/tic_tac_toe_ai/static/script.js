let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

function makeMove(index) {

    if (board[index] !== "" || gameOver) {
        return;
    }

    board[index] = "X";
    updateBoard();

    if (checkGame()) {
        return;
    }

    statusText.innerText = "AI is thinking...";

    fetch("http://127.0.0.1:8000/ai-move", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            board: board
        })
    })
    .then(response => response.json())
    .then(data => {

        if (data.move !== null) {
            board[data.move] = "O";
        }

        updateBoard();
        checkGame();

        if (!gameOver) {
            statusText.innerText = "Your Turn";
        }
    });
}


function updateBoard() {

    cells.forEach((cell, index) => {
        cell.innerText = board[index];
    });
}


function checkGame() {

    const winningPositions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let position of winningPositions) {

        const [a, b, c] = position;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            statusText.innerText =
                board[a] === "X"
                ? "🎉 You Win!"
                : "🤖 AI Wins!";

            gameOver = true;
            return true;
        }
    }

    if (!board.includes("")) {

        statusText.innerText = "🤝 It's a Draw!";
        gameOver = true;
        return true;
    }

    return false;
}


function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    gameOver = false;

    cells.forEach(cell => {
        cell.innerText = "";
    });

    statusText.innerText = "Your Turn";
}