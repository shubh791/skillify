/* ================= NAVBAR SCROLL EFFECT ================= */
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* ================= HERO TEXT CAROUSEL ================= */
document.addEventListener("DOMContentLoaded", () => {
  const lines = document.querySelectorAll(".hero-lines span");
  if (!lines.length) return;

  let current = 0;

  function showLine(index) {
    lines.forEach((line) => {
      line.style.opacity = "0";
      line.style.transform = "translateY(30px)";
    });

    lines[index].style.opacity = "1";
    lines[index].style.transform = "translateY(0)";
  }

  showLine(current);

  setInterval(() => {
    current = (current + 1) % lines.length;
    showLine(current);
  }, 2000);
});

/* ================= FEATURE LINE ANIMATION ================= */
window.addEventListener("load", () => {
  const line = document.querySelector(".feature-line");
  if (!line) return;

  setTimeout(() => {
    line.style.transform = "scaleX(1)";
  }, 400);
});

/* ================= TESTIMONIAL SLIDE LOOP (FINAL) ================= */
/* ================= TESTIMONIAL CONTINUOUS SLIDER (LEFT → RIGHT) ================= */

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".testimonial-card");
  if (!cards.length) return;

  let current = 0;

  // Initialize
  cards.forEach((card, i) => {
    card.classList.remove("active", "exit");
    if (i === 0) card.classList.add("active");
  });

  setInterval(() => {
    const currentCard = cards[current];
    currentCard.classList.remove("active");
    currentCard.classList.add("exit");

    current = (current + 1) % cards.length;
    const nextCard = cards[current];

    nextCard.classList.remove("exit");
    nextCard.classList.add("active");
  }, 4000); // smooth premium timing
});
/* ================= TRUSTED SECTION ANIMATION ================= */
document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector(".trusted-card");
  if (!card) return;

  card.style.opacity = "0";
  card.style.transform = "translateY(20px)";

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        card.style.transition = "0.6s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }
    },
    { threshold: 0.4 }
  );

  observer.observe(card);
});

