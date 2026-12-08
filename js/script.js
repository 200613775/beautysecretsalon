
// ================================
// MOBILE NAVIGATION
// ================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close menu when a navigation link is clicked

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});


// ================================
// AUTOMATIC REVIEW SLIDER
// ================================

const reviewCards = document.querySelectorAll(".review-card");
const nextButton = document.getElementById("nextReview");
const prevButton = document.getElementById("prevReview");
const sliderDots = document.getElementById("sliderDots");

let currentReview = 0;
let reviewTimer;

function createReviewDots() {
    reviewCards.forEach((card, index) => {
        const dot = document.createElement("button");

        dot.classList.add("slider-dot");
        dot.setAttribute("aria-label", `Show review ${index + 1}`);

        dot.addEventListener("click", () => {
            showReview(index);
            restartTimer();
        });

        sliderDots.appendChild(dot);
    });
}

function showReview(index) {
    reviewCards.forEach((card, i) => {
        card.classList.toggle("active", i === index);
    });

    const dots = sliderDots.querySelectorAll(".slider-dot");

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });

    currentReview = index;
}

function nextReview() {
    const nextIndex = (currentReview + 1) % reviewCards.length;
    showReview(nextIndex);
}

function previousReview() {
    const previousIndex =
        (currentReview - 1 + reviewCards.length) % reviewCards.length;

    showReview(previousIndex);
}

function startTimer() {
    reviewTimer = setInterval(nextReview, 4500);
}

function restartTimer() {
    clearInterval(reviewTimer);
    startTimer();
}

nextButton.addEventListener("click", () => {
    nextReview();
    restartTimer();
});

prevButton.addEventListener("click", () => {
    previousReview();
    restartTimer();
});

// Initialize slider

if (reviewCards.length > 0) {
    createReviewDots();
    showReview(0);
    startTimer();
}


// ================================
// CURRENT YEAR IN FOOTER
// ================================

document.getElementById("year").textContent =
    new Date().getFullYear();