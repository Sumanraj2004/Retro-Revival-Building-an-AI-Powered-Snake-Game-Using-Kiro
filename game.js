const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const gridSize = 20;
let snake = [{ x: 200, y: 200 }];
let food = randomFood();
let dx = gridSize;
let dy = 0;
let score = 0;
let aiMode = false;
let speed = 150;

function toggleAI() {
    aiMode = !aiMode;
    document.getElementById("status").innerText = aiMode ? "AI: ON" : "AI: OFF";
}

function randomFood() {
    return {
        x: Math.floor(Math.random() * 20) * gridSize,
        y: Math.floor(Math.random() * 20) * gridSize
    };
}

document.addEventListener("keydown", e => {
    if (aiMode) return;
    if (e.key === "ArrowUp" && dy === 0) [dx, dy] = [0, -gridSize];
    if (e.key === "ArrowDown" && dy === 0) [dx, dy] = [0, gridSize];
    if (e.key === "ArrowLeft" && dx === 0) [dx, dy] = [-gridSize, 0];
    if (e.key === "ArrowRight" && dx === 0) [dx, dy] = [gridSize, 0];
});

function gameLoop() {
    if (aiMode) {
        const move = getAIMove(snake, food);
        dx = move.dx;
        dy = move.dy;
        document.getElementById("hint").innerText = "AI Decision: " + move.reason;
    }

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Collision detection
    if (
        head.x < 0 || head.y < 0 ||
        head.x >= canvas.width || head.y >= canvas.height ||
        snake.some(seg => seg.x === head.x && seg.y === head.y)
    ) {
        alert("Game Over! Score: " + score);
        document.location.reload();
        return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        food = randomFood();
        speed = Math.max(60, speed - 5); // adaptive difficulty
    } else {
        snake.pop();
    }

    draw();
    setTimeout(gameLoop, speed);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, gridSize, gridSize);

    ctx.fillStyle = "lime";
    snake.forEach(seg => ctx.fillRect(seg.x, seg.y, gridSize, gridSize));
}

gameLoop();
