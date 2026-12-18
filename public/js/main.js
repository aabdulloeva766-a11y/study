
const themeBtn = document.querySelector("#themeBtn");
const stars = document.querySelector("#stars");

let dark = localStorage.getItem("theme") === "dark";

function createStars() {
    if (!stars) return;

    stars.innerHTML = "";

    if (!dark) return;

    for (let i = 0; i < 120; i++) {
        let star = document.createElement("div");

        star.classList.add("star");

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 5 + "s";

        stars.append(star);
    }
}

function setTheme() {
    document.body.classList.toggle("dark", dark);

    if (themeBtn) {
        themeBtn.textContent = dark ? "☀" : "☾";
    }

    localStorage.setItem("theme", dark ? "dark" : "light");

    createStars();
}

if (themeBtn) {
    themeBtn.addEventListener("click", function() {
        dark = !dark;
        setTheme();
    });
}

setTheme();

function showDate() {
    let todayDate = document.querySelector("#todayDate");

    if (!todayDate) return;

    let date = new Date();

    todayDate.textContent = date.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function updateStats() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let cards = JSON.parse(localStorage.getItem("flashcards")) || [];

    let done = tasks.filter(function(task) {
        return task.done;
    });

    let percent = 0;

    if (tasks.length > 0) {
        percent = Math.round(done.length / tasks.length * 100);
    }

    let taskCount = document.querySelector("#taskCount");
    let progressPercent = document.querySelector("#progressPercent");
    let progressBarHome = document.querySelector("#progressBarHome");
    let homeProgressText = document.querySelector("#homeProgressText");
    let homeCards = document.querySelector("#homeCards");
    let studyTime = document.querySelector("#studyTime");

    if (taskCount) taskCount.textContent = done.length;
    if (progressPercent) progressPercent.textContent = percent + "%";
    if (progressBarHome) progressBarHome.style.width = percent + "%";
    if (homeProgressText) homeProgressText.textContent = percent + "%";
    if (homeCards) homeCards.textContent = cards.length;

    if (studyTime) {
        studyTime.textContent =
            Number(localStorage.getItem("focusMinutes")) || 0;
    }
}

showDate();
updateStats();
