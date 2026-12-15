let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");
let restart = document.querySelector(".Restart");
let start = document.querySelector(".start");

restart.addEventListener("click", function () {
  restartGame();
});

start.addEventListener("click", function () {
  startGame();
});
let snake = [
  { x: 200, y: 200 },
  { x: 180, y: 200 },
  { x: 160, y: 200 },
];

let dx = 20;
let dy = 0;

let score = 0;
let highScore = 0;

function startGame() {
  if (gameInterval !== null) return;

  gameInterval = setInterval(() => {
    moveSnake();

    if (checkCollision()) {
      gameOver();
      return;
    }

    drawGame();
  }, 200);
}

function moveSnake() {
  let newHead = { x: snake[0].x + dx, y: snake[0].y + dy };
  if (newHead.x === food.x && newHead.y === food.y) {
    score += 10;
    if (score > highScore) {
      highScore = score;
      document.getElementById("highScore").innerText = highScore;
    }
    document.getElementById("score").innerText = score;
    snake.unshift(newHead);
    food.x = Math.floor(Math.random() * 20) * 20;
    food.y = Math.floor(Math.random() * 20) * 20;
    return;
  }
  snake.pop();
  snake.unshift(newHead);
}

function checkCollision() {
  let head = snake[0];
  if (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height
  ) {
    return true;
  }
  if (
    snake.slice(1).some((block) => block.x === head.x && block.y === head.y)
  ) {
    return true;
  }
  return false;
}
function drawSnake() {
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = "green";
    ctx.fillRect(snake[i].x, snake[i].y, 20, 20);
  }
}

function drawFood() {
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, 20, 20);
}
function drawGrid() {
  ctx.strokeStyle = "grey";
  ctx.lineWidth = 1;

  //verticalloop
  for (let i = 0; i <= 400; i += 20) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 400);
    ctx.stroke();
  }

  //horizontal loop
  for (let i = 0; i <= 400; i += 20) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(400, i);
    ctx.stroke();
  }
  ctx.strokeStyle = "black";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 396, 396);
}
function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGrid();
  drawFood();
  drawSnake();
}

let food = {
  x: Math.floor(Math.random() * 20) * 20,
  y: Math.floor(Math.random() * 20) * 20,
};

let gameInterval = null;
drawGame();

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" && dy === 0) {
    dx = 0;
    dy = -20;
  } else if (event.key === "ArrowDown" && dy === 0) {
    dx = 0;
    dy = 20;
  } else if (event.key === "ArrowLeft" && dx === 0) {
    dx = -20;
    dy = 0;
  } else if (event.key === "ArrowRight" && dx === 0) {
    dx = 20;
    dy = 0;
  }
});

function restartGame() {
  clearInterval(gameInterval);
  snake = [
    { x: 200, y: 200 },
    { x: 180, y: 200 },
    { x: 160, y: 200 },
  ];
  score = 0;
  dx = 20;
  dy = 0;
  document.getElementById("score").innerText = score;
  document.getElementById("gameOverMessage").style.display = "none";

  food.x = Math.floor(Math.random() * 20) * 20;
  food.y = Math.floor(Math.random() * 20) * 20;
  drawGame();
}

function gameOver() {
  clearInterval(gameInterval);
  gameInterval = null;
  ctx.fillStyle = "black";
  ctx.font = "30px Arial";
  ctx.fillText("Game Over", 120, 200);
  document.getElementById("gameOverMessage").innerText =
    "Game Over! Press Space to Restart";
  document.getElementById("gameOverMessage").style.display = "block";

  document.addEventListener("keydown", (event) => {
    if (event.key === " ") {
      restartGame();
    }
  });
}
if (event.code === "Space") {
  drawGame();
}
