
const frontInput = document.querySelector("#frontInput");
const backInput = document.querySelector("#backInput");
const addFlashcard = document.querySelector("#addFlashcard");

const flashcard = document.querySelector("#flashcard");
const flashcardText = document.querySelector("#flashcardText");
const flashcardHint = document.querySelector("#flashcardHint");

const prevCard = document.querySelector("#prevCard");
const flipCard = document.querySelector("#flipCard");
const nextCard = document.querySelector("#nextCard");
const shuffleCards = document.querySelector("#shuffleCards");

const flashcardList = document.querySelector("#flashcardList");
const flashCounter = document.querySelector("#flashCounter");

let cards = JSON.parse(localStorage.getItem("flashcards")) || [];
let currentIndex = 0;
let flipped = false;

function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(cards));
}

function showCard() {
    if (cards.length === 0) {
        flashcardText.textContent = "Пока нет карточек";
        flashcardHint.textContent = "Добавь первую карточку ниже";
        flashCounter.textContent = "0 / 0";
        return;
    }

    if (currentIndex >= cards.length) {
        currentIndex = 0;
    }

    let card = cards[currentIndex];

    flashcardText.textContent = flipped ? card.back : card.front;
    flashcardHint.textContent = flipped ? "Ответ" : "Нажми, чтобы увидеть ответ";
    flashCounter.textContent = (currentIndex + 1) + " / " + cards.length;
}

function showCardList() {
    flashcardList.innerHTML = "";

    cards.forEach(function(card, index) {
        let item = document.createElement("div");
        item.classList.add("flashcard-item");

        let front = document.createElement("span");
        front.textContent = card.front;

        let remove = document.createElement("button");
        remove.textContent = "Удалить";

        remove.addEventListener("click", function() {
            cards.splice(index, 1);
            currentIndex = 0;
            flipped = false;

            saveCards();
            showCard();
            showCardList();
        });

        item.append(front, remove);
        flashcardList.append(item);
    });

    let total = document.querySelector("#flashcardTotal");
    if (total) total.textContent = cards.length;
}

function createCard() {
    let front = frontInput.value.trim();
    let back = backInput.value.trim();

    if (front === "" || back === "") {
        frontInput.focus();
        return;
    }

    cards.push({
        front: front,
        back: back
    });

    saveCards();

    frontInput.value = "";
    backInput.value = "";

    currentIndex = cards.length - 1;
    flipped = false;

    showCard();
    showCardList();
}

function flip() {
    if (cards.length === 0) return;

    flipped = !flipped;
    showCard();
}

function next() {
    if (cards.length === 0) return;

    currentIndex++;

    if (currentIndex >= cards.length) {
        currentIndex = 0;
    }

    flipped = false;
    showCard();
}

function previous() {
    if (cards.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = cards.length - 1;
    }

    flipped = false;
    showCard();
}

function shuffle() {
    if (cards.length < 2) return;

    cards.sort(function() {
        return Math.random() - 0.5;
    });

    currentIndex = 0;
    flipped = false;

    saveCards();
    showCard();
    showCardList();
}

addFlashcard.addEventListener("click", createCard);
flashcard.addEventListener("click", flip);
flipCard.addEventListener("click", flip);
nextCard.addEventListener("click", next);
prevCard.addEventListener("click", previous);
shuffleCards.addEventListener("click", shuffle);

showCard();
showCardList();
