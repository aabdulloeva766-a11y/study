
const taskInput = document.querySelector("#taskInput");
const taskCategory = document.querySelector("#taskCategory");
const taskDate = document.querySelector("#taskDate");
const addTask = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateProgress() {
    let done = tasks.filter(function(task) {
        return task.done;
    });

    let percent = tasks.length === 0
        ? 0
        : Math.round(done.length / tasks.length * 100);

    let progress = document.querySelector("#taskProgress");
    let progressText = document.querySelector("#progressText");
    let totalTasks = document.querySelector("#totalTasks");
    let completedTasks = document.querySelector("#completedTasks");

    if (progress) progress.style.width = percent + "%";
    if (progressText) progressText.textContent = percent + "%";
    if (totalTasks) totalTasks.textContent = tasks.length;
    if (completedTasks) completedTasks.textContent = done.length;
}

function showTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = "<p class='empty-message'>Пока нет задач. Добавь первую!</p>";
    }

    tasks.forEach(function(task, index) {
        let item = document.createElement("div");
        item.classList.add("task-item");

        if (task.done) {
            item.classList.add("completed");
        }

        let name = document.createElement("span");
        name.textContent = task.name;

        let category = document.createElement("small");
        category.textContent = task.category;

        let date = document.createElement("small");
        date.textContent = task.date || "Без даты";

        let check = document.createElement("button");
        check.textContent = task.done ? "✓" : "○";
        check.classList.add("task-check");

        check.addEventListener("click", function() {
            tasks[index].done = !tasks[index].done;
            saveTasks();
            showTasks();
        });

        let remove = document.createElement("button");
        remove.textContent = "Удалить";
        remove.classList.add("task-delete");

        remove.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        });

        let info = document.createElement("div");
        info.classList.add("task-info");
        info.append(name, category, date);

        item.append(check, info, remove);
        taskList.append(item);
    });

    updateProgress();
}

function createTask() {
    let name = taskInput.value.trim();

    if (name === "") {
        taskInput.focus();
        return;
    }

    let task = {
        name: name,
        category: taskCategory.value,
        date: taskDate.value,
        done: false
    };

    tasks.push(task);

    saveTasks();
    showTasks();

    taskInput.value = "";
    taskInput.focus();
}

addTask.addEventListener("click", createTask);

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        createTask();
    }
});

showTasks();
