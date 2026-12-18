
const nameInput = document.querySelector("#nameInput");
const descriptionInput = document.querySelector("#descriptionInput");
const saveProfile = document.querySelector("#saveProfile");

const profileName = document.querySelector("#profileName");
const profileDescription = document.querySelector("#profileDescription");

function updateProfile() {
    let name = localStorage.getItem("profileName") || "Студент";
    let description = localStorage.getItem("profileDescription") ||
        "Каждый день — новый шаг к знаниям.";

    profileName.textContent = name;
    profileDescription.textContent = description;

    if (nameInput) nameInput.value = name;
    if (descriptionInput) descriptionInput.value = description;
}

function saveProfileData() {
    let name = nameInput.value.trim();
    let description = descriptionInput.value.trim();

    if (name === "") {
        nameInput.focus();
        return;
    }

    localStorage.setItem("profileName", name);
    localStorage.setItem("profileDescription", description);

    updateProfile();

    saveProfile.textContent = "Сохранено ✓";

    setTimeout(function() {
        saveProfile.textContent = "Сохранить изменения";
    }, 2000);
}

function updateStatistics() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let cards = JSON.parse(localStorage.getItem("flashcards")) || [];

    let doneTasks = tasks.filter(function(task) {
        return task.done;
    });

    let minutes = Number(localStorage.getItem("focusMinutes")) || 0;

    let profileTasks = document.querySelector("#profileTasks");
    let profileCards = document.querySelector("#profileCards");
    let profileMinutes = document.querySelector("#profileMinutes");

    if (profileTasks) profileTasks.textContent = doneTasks.length;
    if (profileCards) profileCards.textContent = cards.length;
    if (profileMinutes) profileMinutes.textContent = minutes;
}

function updateAchievements() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let cards = JSON.parse(localStorage.getItem("flashcards")) || [];
    let minutes = Number(localStorage.getItem("focusMinutes")) || 0;

    let doneTasks = tasks.filter(function(task) {
        return task.done;
    });

    let achievementTask = document.querySelector("#achievementTask");
    let achievementCard = document.querySelector("#achievementCard");
    let achievementTime = document.querySelector("#achievementTime");

    if (achievementTask) {
        achievementTask.textContent =
            doneTasks.length >= 1 ? "Получено ✓" : "Пока не получено";
    }

    if (achievementCard) {
        achievementCard.textContent =
            cards.length >= 5 ? "Получено ✓" : "Пока не получено";
    }

    if (achievementTime) {
        achievementTime.textContent =
            minutes >= 60 ? "Получено ✓" : "Пока не получено";
    }
}

if (saveProfile) {
    saveProfile.addEventListener("click", saveProfileData);
}

updateProfile();
updateStatistics();
updateAchievements();
