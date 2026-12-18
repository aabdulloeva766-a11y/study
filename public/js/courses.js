
const courseSearch = document.querySelector("#courseSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const courseCards = document.querySelectorAll(".course-card");
const noCourses = document.querySelector("#noCourses");

let currentCategory = "all";

function filterCourses() {
    let search = courseSearch.value.toLowerCase();
    let visibleCount = 0;

    courseCards.forEach(function(card) {
        let name = card.dataset.name.toLowerCase();
        let category = card.dataset.category;

        let matchesSearch = name.includes(search);
        let matchesCategory =
            currentCategory === "all" ||
            category === currentCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (noCourses) {
        noCourses.style.display = visibleCount === 0 ? "block" : "none";
    }
}

if (courseSearch) {
    courseSearch.addEventListener("input", filterCourses);
}

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
        currentCategory = button.dataset.category;

        filterCourses();
    });
});

const courseActions = document.querySelectorAll(".course-action");

courseActions.forEach(function(button) {
    button.addEventListener("click", function() {
        let card = button.closest(".course-card");

        if (!card) return;

        let courseName = card.dataset.course || card.dataset.name;

        let selectedCourses =
            JSON.parse(localStorage.getItem("selectedCourses")) || [];

        if (selectedCourses.includes(courseName)) {
            button.textContent = "Уже добавлен ✓";
            return;
        }

        selectedCourses.push(courseName);

        localStorage.setItem(
            "selectedCourses",
            JSON.stringify(selectedCourses)
        );

        button.textContent = "Добавлено ✓";
    });
});

courseActions.forEach(function(button) {
    let card = button.closest(".course-card");

    if (!card) return;

    let courseName = card.dataset.course || card.dataset.name;
    let selectedCourses =
        JSON.parse(localStorage.getItem("selectedCourses")) || [];

    if (selectedCourses.includes(courseName)) {
        button.textContent = "Уже добавлен ✓";
    }
});

filterCourses();
