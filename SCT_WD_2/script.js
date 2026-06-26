let startTime;
let elapsedTime = 0;
let interval;
let running = false;

let lapTimes = [];

const display = document.getElementById("display");
const laps = document.getElementById("laps");

const totalLaps = document.getElementById("totalLaps");
const fastestLap = document.getElementById("fastestLap");
const slowestLap = document.getElementById("slowestLap");

document.getElementById("startBtn").addEventListener("click", startTimer);
document.getElementById("pauseBtn").addEventListener("click", pauseTimer);
document.getElementById("resetBtn").addEventListener("click", resetTimer);
document.getElementById("lapBtn").addEventListener("click", recordLap);

function startTimer(){

    if(running) return;

    running = true;

    startTime = Date.now() - elapsedTime;

    interval = setInterval(updateTime,10);

}

function pauseTimer(){

    running = false;

    clearInterval(interval);

}

function resetTimer(){

    running = false;

    clearInterval(interval);

    elapsedTime = 0;

    lapTimes = [];

    display.textContent = "00:00:00.00";

    laps.innerHTML = "";

    totalLaps.textContent = "0";
    fastestLap.textContent = "--";
    slowestLap.textContent = "--";

}

function updateTime(){

    elapsedTime = Date.now() - startTime;

    display.textContent = formatTime(elapsedTime);

}

function formatTime(time){

    let hours = Math.floor(time/3600000);

    let minutes = Math.floor((time%3600000)/60000);

    let seconds = Math.floor((time%60000)/1000);

    let milliseconds = Math.floor((time%1000)/10);

    return (
        String(hours).padStart(2,'0') + ":" +
        String(minutes).padStart(2,'0') + ":" +
        String(seconds).padStart(2,'0') + "." +
        String(milliseconds).padStart(2,'0')
    );

}

function recordLap(){

    if(!running) return;

    let lap = elapsedTime;

    lapTimes.push(lap);

    let li = document.createElement("li");

    li.textContent =
        `Lap ${lapTimes.length} : ${formatTime(lap)}`;

    laps.prepend(li);

    updateStats();

}

function updateStats(){

    totalLaps.textContent = lapTimes.length;

    let fastest = Math.min(...lapTimes);

    let slowest = Math.max(...lapTimes);

    fastestLap.textContent =
        formatTime(fastest);

    slowestLap.textContent =
        formatTime(slowest);

}

document.addEventListener("keydown",(e)=>{

    if(e.code==="Space"){

        e.preventDefault();

        if(running)
            pauseTimer();
        else
            startTimer();

    }

    if(e.key==="l" || e.key==="L")
        recordLap();

    if(e.key==="r" || e.key==="R")
        resetTimer();

});