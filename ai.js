function getAIMove(snake, food) {
    const head = snake[0];

    const directions = [
        { dx: 20, dy: 0, name: "RIGHT" },
        { dx: -20, dy: 0, name: "LEFT" },
        { dx: 0, dy: 20, name: "DOWN" },
        { dx: 0, dy: -20, name: "UP" }
    ];

    let safeMoves = directions.filter(d => {
        const nx = head.x + d.dx;
        const ny = head.y + d.dy;

        return (
            nx >= 0 && ny >= 0 &&
            nx < 400 && ny < 400 &&
            !snake.some(seg => seg.x === nx && seg.y === ny)
        );
    });

    if (safeMoves.length === 0) {
        return { dx: 0, dy: 0, reason: "No safe moves" };
    }

    safeMoves.sort((a, b) => {
        const da = Math.abs(head.x + a.dx - food.x) + Math.abs(head.y + a.dy - food.y);
        const db = Math.abs(head.x + b.dx - food.x) + Math.abs(head.y + b.dy - food.y);
        return da - db;
    });

    return {
        dx: safeMoves[0].dx,
        dy: safeMoves[0].dy,
        reason: "Closest safe path to food"
    };
}
