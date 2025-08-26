let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval;
let running = false;
let lapCount = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

function updateTime() {
  updatedTime = Date.now() - startTime;
  let time = new Date(updatedTime);

  let minutes = time.getUTCMinutes().toString().padStart(2, "0");
  let seconds = time.getUTCSeconds().toString().padStart(2, "0");
  let milliseconds = Math.floor(time.getUTCMilliseconds() / 10)
    .toString()
    .padStart(2, "0");

  display.innerText = `${minutes}:${seconds}.${milliseconds}`;
}

// Start
startBtn.onclick = function () {
  if (!running) {
    startTime = Date.now() - difference;
    timerInterval = setInterval(updateTime, 10);
    running = true;
  }
};

// Pause
pauseBtn.onclick = function () {
  if (running) {
    clearInterval(timerInterval);
    difference = Date.now() - startTime;
    running = false;
  }
};

// Reset
resetBtn.onclick = function () {
  clearInterval(timerInterval);
  running = false;
  difference = 0;
  display.innerText = "00:00.00";
  laps.innerHTML = "";
  lapCount = 0;
};

// Lap
lapBtn.onclick = function () {
  if (running) {
    lapCount++;
    const li = document.createElement("li");
    li.innerText = `Lap ${lapCount}: ${display.innerText}`;
    laps.appendChild(li);
  }
};
