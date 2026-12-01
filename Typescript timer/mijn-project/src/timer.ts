const timer = document.getElementById("timer")
const startButton = document.getElementById("start")
const stopButton = document.getElementById("stop")
const resetButton = document.getElementById("reset")
startButton?.addEventListener("click", startTimer)
stopButton?.addEventListener("click", stopTimer)
resetButton?.addEventListener("click", resetTimer)
let timerIsRunning: boolean;
let time = 0;
let timerInterval: ReturnType<typeof setInterval>
let startTime = 0;


function TickTimer(){
    time += 0.02;
    if (timer != null)
        timer.textContent = `${formatTime(time)}`;
}

function startTimer(){
    if (timerIsRunning)
        return;
    timerInterval = setInterval(TickTimer, 20);
    timerIsRunning = true;
    startTime = performance.now();
    refreshTimer();
}

function stopTimer(){
    if (timerIsRunning && timerInterval != null)
    clearInterval(timerInterval)
    timerIsRunning = false;
    refreshTimer();
}

function resetTimer(){
    clearInterval(timerInterval)
    if (timerIsRunning)
    timerInterval = setInterval(TickTimer, 20);
    time = 0;
    refreshTimer();
}

function refreshTimer(){
     if (timer != null)
        timer.textContent = `${formatTime(time)}`;
}

function formatTime(time: number): string{
    const ms = Math.floor(time * 100) % 100  ;
    const s = Math.floor(time % 60);
    const m = Math.floor(time / 60) % 60;
    const h = Math.floor(time / 3600) % 24;

    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(ms).padStart(2, "0")}`
}