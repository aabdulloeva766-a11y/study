
const timerDisplay = document.querySelector("#timerDisplay");
const timerStatus = document.querySelector("#timerStatus");

const startTimer = document.querySelector("#startTimer");
const resetTimer = document.querySelector("#resetTimer");

const modeButtons = document.querySelectorAll(".focus-modes button");

let time = 25 * 60;
let timer = null;
let running = false;
let currentMode = 25;

function showTime() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function saveStudyTime() {
    let total = Number(localStorage.getItem("focusMinutes")) || 0;
    let sessions = Number(localStorage.getItem("focusSessions")) || 0;
    let today = Number(localStorage.getItem("focusToday")) || 0;

    let currentDate = new Date().toLocaleDateString();
    let savedDate = localStorage.getItem("focusDate");

    if (savedDate !== currentDate) {
        today = 0;
    }

    total += currentMode;
    sessions++;
    today += currentMode;

    localStorage.setItem("focusMinutes", total);
    localStorage.setItem("focusSessions", sessions);
    localStorage.setItem("focusToday", today);
    localStorage.setItem("focusDate", currentDate);

    updateFocusStats();
}

function updateFocusStats() {
    let total = Number(localStorage.getItem("focusMinutes")) || 0;
    let sessions = Number(localStorage.getItem("focusSessions")) || 0;
    let today = Number(localStorage.getItem("focusToday")) || 0;

    let savedDate = localStorage.getItem("focusDate");
    let currentDate = new Date().toLocaleDateString();

    if (savedDate !== currentDate) {
        today = 0;
        localStorage.setItem("focusToday", "0");
        localStorage.setItem("focusDate", currentDate);
    }

    let totalElement = document.querySelector("#focusTotal");
    let sessionsElement = document.querySelector("#focusSessions");
    let todayElement = document.querySelector("#focusToday");

    if (totalElement) totalElement.textContent = total;
    if (sessionsElement) sessionsElement.textContent = sessions;
    if (todayElement) todayElement.textContent = today + " мин";
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
    running = false;

    startTimer.textContent = "▶ Начать";
}

function startCountdown() {
    if (running) {
        stopTimer();
        timerStatus.textContent = "Пауза";
        return;
    }

    running = true;
    startTimer.textContent = "Ⅱ Пауза";
    timerStatus.textContent = "В процессе...";

    timer = setInterval(function() {
        time--;

        showTime();

        if (time <= 0) {
            stopTimer();
            timerStatus.textContent = "Сессия завершена! 🎉";

            if (currentMode === 25) {
                saveStudyTime();
            }
        }
    }, 1000);
}

function resetCountdown() {
    stopTimer();
    time = currentMode * 60;
    timerStatus.textContent = "Готов к началу";
    showTime();
}

function changeMode(button) {
    stopTimer();

    modeButtons.forEach(function(item) {
        item.classList.remove("active");
    });

    button.classList.add("active");

    currentMode = Number(button.dataset.time);
    time = currentMode * 60;

    timerStatus.textContent = "Готов к началу";
    showTime();
}

startTimer.addEventListener("click", startCountdown);
resetTimer.addEventListener("click", resetCountdown);

modeButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        changeMode(button);
    });
});

showTime();
updateFocusStats();
