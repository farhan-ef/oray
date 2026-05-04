const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const startButton = document.getElementById('startButton');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
const tileCount = canvas.width / gridSize;
let snake = [{ x: 10, y: 10 }];
let velocity = { x: 0, y: 0 };
let food = { x: 5, y: 5 };
let score = 0;
let gameInterval = null;
let gameOver = false;

function resetGame() {
  snake = [{ x: 10, y: 10 }];
  velocity = { x: 0, y: 0 };
  food = getRandomPosition();
  score = 0;
  gameOver = false;
  scoreEl.textContent = score;
  draw();
}

function getRandomPosition() {
  return {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount),
  };
}

function startGame() {
  if (gameInterval) return;
  resetGame();
  gameInterval = setInterval(update, 120);
}

function stopGame() {
  clearInterval(gameInterval);
  gameInterval = null;
}

function update() {
  if (gameOver) {
    stopGame();
    return;
  }

  const head = { x: snake[0].x + velocity.x, y: snake[0].y + velocity.y };
  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
    gameOver = true;
  }

  for (let i = 1; i < snake.length; i += 1) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      gameOver = true;
    }
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 1;
    scoreEl.textContent = score;
    food = getRandomPosition();
    while (snake.some(segment => segment.x === food.x && segment.y === food.y)) {
      food = getRandomPosition();
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = '#0b1220';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#ff7b00';
  ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

  ctx.fillStyle = '#e0e1dd';
  snake.forEach((segment, index) => {
    ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    if (index === 0) {
      ctx.fillStyle = '#3f72af';
      ctx.fillRect(segment.x * gridSize + 4, segment.y * gridSize + 4, gridSize - 8, gridSize - 8);
      ctx.fillStyle = '#e0e1dd';
    }
  });

  if (gameOver) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '28px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2 - 10);
    ctx.font = '18px Inter, sans-serif';
    ctx.fillText('Tekan Mulai Ulang untuk bermain lagi', canvas.width / 2, canvas.height / 2 + 24);
  }
}

function changeDirection(event) {
  const key = event.key;

  if (key === 'ArrowUp' && velocity.y !== 1) {
    velocity = { x: 0, y: -1 };
  }
  if (key === 'ArrowDown' && velocity.y !== -1) {
    velocity = { x: 0, y: 1 };
  }
  if (key === 'ArrowLeft' && velocity.x !== 1) {
    velocity = { x: -1, y: 0 };
  }
  if (key === 'ArrowRight' && velocity.x !== -1) {
    velocity = { x: 1, y: 0 };
  }
}

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', resetGame);
document.addEventListener('keydown', changeDirection);

resetGame();
