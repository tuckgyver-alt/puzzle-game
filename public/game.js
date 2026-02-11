const size = 4;
let tiles = [];
let emptyIndex;
let startTime;
let timerInterval;

const puzzle = document.getElementById("puzzle");

function createPuzzle() {
  tiles = [...Array(size * size).keys()];
  shuffle(tiles);
  drawPuzzle();
  startTimer();
}

function drawPuzzle() {
  puzzle.innerHTML = "";
  tiles.forEach((num, i) => {
    const div = document.createElement("div");

    if (num === size * size - 1) {
      div.className = "tile empty";
      emptyIndex = i;
    } else {
      div.className = "tile";
      const x = (num % size) * 90;
      const y = Math.floor(num / size) * 90;
      div.style.backgroundPosition = `-${x}px -${y}px`;
      div.onclick = () => moveTile(i);
    }

    puzzle.appendChild(div);
  });
}

function moveTile(index) {
  const validMoves = [emptyIndex - 1, emptyIndex + 1, emptyIndex - size, emptyIndex + size];
  if (validMoves.includes(index)) {
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    emptyIndex = index;
    drawPuzzle();
    checkWin();
  }
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function startTimer() {
  startTime = Date.now();
  timerInterval = setInterval(() => {
    const t = Math.floor((Date.now() - startTime) / 1000);
    document.getElementById("timer").innerText = t + "초";
  }, 1000);
}

function checkWin() {
  if (tiles.every((v, i) => v === i)) {
    clearInterval(timerInterval);
    const time = Math.floor((Date.now() - startTime) / 1000);
    saveScore(time);
  }
}

function saveScore(time) {
  const name = document.getElementById("playerName").value || "익명";
  fetch("/api/score", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name, time })
  }).then(loadRanking);
}

function loadRanking() {
  fetch("/api/rank")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("ranking");
      list.innerHTML = "";
      data.forEach(r => {
        const li = document.createElement("li");
        li.innerText = `${r.name} - ${r.time}초`;
        list.appendChild(li);
      });
    });
}

createPuzzle();
loadRanking();
