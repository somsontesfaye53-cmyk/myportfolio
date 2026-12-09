// ANIMATED TEXT

const words = [
    "Student",
    "Programmer",
    "Web Developer",
    "Creative Thinker"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect() {
    const element = document.getElementById("typing");

    if (!element) return;

    const word = words[wordIndex];

    if (!deleting) {
        element.textContent = word.substring(0, letterIndex + 1);
        letterIndex++;

        if (letterIndex === word.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        element.textContent = word.substring(0, letterIndex - 1);
        letterIndex--;

        if (letterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();

// DARK AND LIGHT MODE

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    themeButton.textContent =
        document.body.classList.contains("light-mode")
        ? "🌙 Dark Mode"
        : "☀ Light Mode";
});

// MOBILE MENU

const menuButton = document.getElementById("menuToggle");
const navigation = document.getElementById("mainNav");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("show");
});

document.querySelectorAll("#mainNav a").forEach(link => {
    link.addEventListener("click", function () {
        navigation.classList.remove("show");
    });
});

// SCROLL ANIMATION

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(
    ".section, .card, .stats"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});