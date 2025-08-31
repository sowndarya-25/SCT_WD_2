let running = false;
let startTime = null;
let elapsed = 0;
let timerID = null;
const display = document.getElementById('display');
const lapsUl = document.getElementById('laps');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');

function formatTime(ms) {
    const centis = Math.floor((ms % 1000) / 10);
    const secs = Math.floor((ms / 1000) % 60);
    const mins = Math.floor((ms / 60000) % 60);
    const hrs = Math.floor(ms / 3600000);
    return `${hrs.toString().padStart(2,'0')}:${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}.${centis.toString().padStart(2,'0')}`;
}

function updateDisplay() {
    display.textContent = formatTime(elapsed);
}
function tick() {
    elapsed = Date.now() - startTime;
    updateDisplay();
}

startBtn.addEventListener('click', function() {
    if (running) return;
    running = true;
    startTime = Date.now() - elapsed;
    timerID = setInterval(tick, 10);

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    resetBtn.disabled = false;
    lapBtn.disabled = false;
});

pauseBtn.addEventListener('click', function() {
    if (!running) return;
    running = false;
    clearInterval(timerID);

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
});

resetBtn.addEventListener('click', function() {
    running = false;
    clearInterval(timerID);
    elapsed = 0;
    updateDisplay();
    lapsUl.innerHTML = '';

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    resetBtn.disabled = true;
    lapBtn.disabled = true;
});

lapBtn.addEventListener('click', function() {
    if (!running) return;
    const lapItem = document.createElement('li');
    lapItem.textContent = `Lap ${lapsUl.children.length + 1}: ${formatTime(elapsed)}`;
    lapsUl.appendChild(lapItem);
});

window.onload = () => {
    updateDisplay();
    pauseBtn.disabled = true;
    resetBtn.disabled = true;
    lapBtn.disabled = true;
};
