// ===== IDE-style portfolio: tabs, explorer, line numbers, terminal =====
const panels = [...document.querySelectorAll(".panel")];
const tabsEl = document.getElementById("tabs");
const viewEl = document.getElementById("view");
const gutEl = document.getElementById("gut");
const miniEl = document.getElementById("mini");
const termEl = document.getElementById("term");
const titleEl = document.getElementById("titleFile");
const codeEl = document.querySelector(".code");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.getElementById("year").textContent = new Date().getFullYear();

// Tabs (built from the panels so HTML stays the single source of truth)
tabsEl.innerHTML = panels
  .map((p) => `<button class="tab" role="tab" data-f="${p.id}">${p.dataset.file}</button>`)
  .join("");

// Minimap (decorative)
miniEl.innerHTML = Array.from({ length: 30 }, (_, i) =>
  `<i style="width:${30 + ((i * 37) % 60)}%"></i>`
).join("");

let typing;
let current = null;

function lineCount() {
  const lh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lh")) || 22;
  return Math.max(24, Math.ceil(viewEl.scrollHeight / lh));
}

function typeCommand(panel) {
  clearInterval(typing);
  const cmd = panel.dataset.cmd;
  const out = panel.dataset.out;
  const base = `<span class="pr">luqman@portfolio</span>:<span style="color:#7fd1ff">~</span>$ `;
  const done = () => {
    termEl.innerHTML = base + cmd + "\n" + out + "\n" + base + '<span class="cur"></span>';
  };
  if (reduceMotion) return done();
  let i = 0;
  typing = setInterval(() => {
    i++;
    termEl.innerHTML = base + cmd.slice(0, i) + '<span class="cur"></span>';
    if (i >= cmd.length) {
      clearInterval(typing);
      done();
    }
  }, 45);
}

function show(id, updateHash = true) {
  const panel = panels.find((p) => p.id === id) || panels[0];
  if (current === panel.id) return;
  current = panel.id;

  panels.forEach((p) => p.classList.toggle("on", p === panel));
  document.querySelectorAll(".tab").forEach((t) => {
    const on = t.dataset.f === panel.id;
    t.classList.toggle("on", on);
    t.setAttribute("aria-selected", on);
    if (on) t.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  document.querySelectorAll(".file").forEach((f) => f.classList.toggle("on", f.dataset.f === panel.id));

  titleEl.textContent = panel.dataset.file;
  codeEl.scrollTop = 0;
  gutEl.textContent = Array.from({ length: lineCount() }, (_, i) => i + 1).join("\n");
  typeCommand(panel);

  if (updateHash && location.hash !== "#" + panel.id) history.replaceState(null, "", "#" + panel.id);
}

tabsEl.addEventListener("click", (e) => {
  const t = e.target.closest(".tab");
  if (t) show(t.dataset.f);
});
document.getElementById("explorer").addEventListener("click", (e) => {
  const f = e.target.closest(".file");
  if (!f) return;
  e.preventDefault();
  show(f.dataset.f);
});
window.addEventListener("hashchange", () => show(location.hash.slice(1), false));
window.addEventListener("resize", () => {
  gutEl.textContent = Array.from({ length: lineCount() }, (_, i) => i + 1).join("\n");
});

show(location.hash.slice(1) || "about", false);
