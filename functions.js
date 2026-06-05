/* Theme Toggle */
const toggle = document.getElementById("themeToggle");
const html = document.documentElement;

toggle.addEventListener("click", () => {
  html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
});

/* Intersection Observer — skill bars + timeline */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.25 },
);

document
  .querySelectorAll(".skill-card, .tl-item")
  .forEach((el) => io.observe(el));

/* Portfolio filter (visual only) */
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

/* Skill bar widths via CSS custom property */
document.querySelectorAll(".skill-bar-fill").forEach((bar) => {
  const w = getComputedStyle(bar).getPropertyValue("--w") || "0.8";
  bar.style.width = parseFloat(w) * 100 + "%";
  bar.style.transform = ""; // reset — width drives it
});
// Re-do as scaleX approach: set max-width
document.querySelectorAll(".skill-bar-fill").forEach((bar) => {
  const w = bar.style.width;
  bar.style.width = w;
  bar.style.transform = "scaleX(0)";
  bar.style.transition = "transform 1.1s 0.2s cubic-bezier(0.4,0,0.2,1)";
  bar.style.transformOrigin = "left";
  // width is already set; observer re-sets transform
});

const barObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.querySelector(".skill-bar-fill").style.transform = "scaleX(1)";
      }
    });
  },
  { threshold: 0.4 },
);
document.querySelectorAll(".skill-card").forEach((c) => barObs.observe(c));

/* Smooth active nav link */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener(
  "scroll",
  () => {
    const scroll = window.scrollY + 80;
    sections.forEach((sec) => {
      if (
        scroll >= sec.offsetTop &&
        scroll < sec.offsetTop + sec.offsetHeight
      ) {
        navLinks.forEach((a) => {
          a.style.color = "";
          if (a.getAttribute("href") === "#" + sec.id)
            a.style.color = "var(--lilac)";
        });
      }
    });
  },
  { passive: true },
);
