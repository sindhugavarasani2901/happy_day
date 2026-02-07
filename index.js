let current = 0;
let score = 0;
const pages = document.querySelectorAll(".page");

function showPage(i) {
  pages.forEach(p => p.classList.remove("active"));
  pages[i].classList.add("active");
}

function nextPage() {
  current++;
  showPage(current);
}

function answer(btn, correct) {
  const rect = btn.getBoundingClientRect();

  for (let i = 0; i < 15; i++) {
    let e = document.createElement("div");
    e.className = "emoji";
    e.innerText = correct ? "💋" : "👊";
    e.style.left = rect.left + Math.random() * 120 + "px";
    e.style.top = rect.top + "px";
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 1200);
  }

  if (correct) score++;

  setTimeout(() => {
    nextPage();
    if (current === pages.length - 1) {
      document.getElementById("score").innerText =
        `Score: ${score} / 7 💕`;
    }
  }, 800);
}

function showWish() {
  document.getElementById("wish").classList.remove("hidden");
}
