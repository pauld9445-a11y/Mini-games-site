// ---- Safe Timer JS ----
const startBtn   = document.getElementById("start");
const stopBtn    = document.getElementById("stop");
const resetBtn   = document.getElementById("refresh");
const timerEl    = document.getElementById("timer");

let intervalId = null;
let ms = 0; 

function render() {
  timerEl.textContent = (ms / 1000).toFixed(1);
}

function start() {
  if (intervalId) return; 
  intervalId = setInterval(() => {
    ms += 100;
    render();
  }, 100);

  startBtn.disabled = true;
  stopBtn.disabled = false;
}

function stop() {
  if (!intervalId) return;
  clearInterval(intervalId);
  intervalId = null;

  startBtn.disabled = false;
  stopBtn.disabled = true;
}

function reset() {
  clearInterval(intervalId);
  intervalId = null;
  ms = 0;
  render();

  startBtn.disabled = false;
  stopBtn.disabled = true;
}

render();
stopBtn.disabled = true;

startBtn.addEventListener("click", start);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);
