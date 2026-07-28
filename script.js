let hr = 0;
let min = 0;
let sec = 0;
let ms = 0;

let timer = null;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateDisplay(){

    let h = hr < 10 ? "0" + hr : hr;
    let m = min < 10 ? "0" + min : min;
    let s = sec < 10 ? "0" + sec : sec;
    let milli = ms < 10 ? "0" + ms : ms;

    display.innerHTML = `${h}:${m}:${s}:${milli}`;
}

function runStopwatch(){

    ms++;

    if(ms == 100){
        ms = 0;
        sec++;
    }

    if(sec == 60){
        sec = 0;
        min++;
    }

    if(min == 60){
        min = 0;
        hr++;
    }

    updateDisplay();
}

document.getElementById("start").addEventListener("click", function(){

    if(timer !== null) return;

    timer = setInterval(runStopwatch,10);
});

document.getElementById("stop").addEventListener("click", function(){

    clearInterval(timer);
    timer = null;
});

document.getElementById("reset").addEventListener("click", function(){

    clearInterval(timer);
    timer = null;

    hr = 0;
    min = 0;
    sec = 0;
    ms = 0;

    updateDisplay();
    laps.innerHTML = "";
});

document.getElementById("lap").addEventListener("click", function(){

    if(timer === null) return;

    let li = document.createElement("li");
    li.textContent = display.innerHTML;
    laps.appendChild(li);
});

updateDisplay();

