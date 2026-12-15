// ===== Mobile menu =====
const nav = document.getElementById("nav");
const toggle = document.getElementById("navToggle");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "[ close ]" : "[ menu ]";
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "[ menu ]";
  })
);

// ===== Highlight the nav link of the section in view =====
const links = [...nav.querySelectorAll("a")];
const targets = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id));
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
targets.forEach((t) => spy.observe(t));

document.getElementById("year").textContent = new Date().getFullYear();
