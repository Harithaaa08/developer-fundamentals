let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");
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
ctx.fillStyle = "green";

let snake = [
  { x: 200, y: 200 },
  { x: 180, y: 200 },
  { x: 160, y: 200 },
];
snake.forEach((block) => {
  ctx.fillRect(block.x, block.y, 20, 20);
});

let dx = 20;
let dy = 0;

let newHead = { x: snake[0].x + dx, y: snake[0].y + dy };
snake.unshift(newHead);
snake.pop();

let food = {
  x: Math.floor(Math.random() * 20) * 20,
  y: Math.floor(Math.random() * 20) * 20,
};
ctx.fillStyle = "red";
ctx.fillRect(food.x, food.y, 20, 20);
