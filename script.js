let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let lapCount = 0;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function timeToString(time) {
    let hrs = Math.floor(time / 3600000);
    let mins = Math.floor((time % 3600000) / 60000);
    let secs = Math.floor((time % 60000) / 1000);
    let ms = time % 1000;

    return (
        String(hrs).padStart(2, '0') + ":" +
        String(mins).padStart(2, '0') + ":" +
        String(secs).padStart(2, '0') + "." +
        String(ms).padStart(3, '0')
    );
}

function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(function printTime() {
        elapsedTime = Date.now() - startTime;
        display.innerHTML = timeToString(elapsedTime);
    }, 10);
}

function pause() {
    clearInterval(timerInterval);
}

function reset() {
    clearInterval(timerInterval);
    display.innerHTML = "00:00:00.000";
    elapsedTime = 0;
    lapCount = 0;
    laps.innerHTML = "";
}

function lap() {
    if (elapsedTime === 0) return;
    lapCount++;
    const li = document.createElement("li");
    li.textContent = "Lap " + lapCount + " - " + timeToString(elapsedTime);
    laps.prepend(li);
}

document.getElementById("startBtn").addEventListener("click", start);
document.getElementById("pauseBtn").addEventListener("click", pause);
document.getElementById("resetBtn").addEventListener("click", reset);
document.getElementById("lapBtn").addEventListener("click", lap);
