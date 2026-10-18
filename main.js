// ---------- Theme toggle ----------
const root = document.documentElement;
const toggle = document.getElementById("themeToggle");

function currentTheme() {
  if (root.dataset.theme) return root.dataset.theme;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

toggle.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ---------- Projects ----------
const grid = document.getElementById("projectsGrid");
const filters = document.getElementById("filters");

const icons = {
  code: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
  demo: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>',
};

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function projectCard(p) {
  const links = [
    p.repo && `<a href="${escapeHTML(p.repo)}" target="_blank" rel="noopener">${icons.code} Code</a>`,
    p.demo && `<a href="${escapeHTML(p.demo)}" target="_blank" rel="noopener">${icons.demo} Demo</a>`,
  ].filter(Boolean).join("");

  return `
    <article class="project card">
      ${p.image ? `<img class="project-img" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)} screenshot" loading="lazy">` : ""}
      <div class="project-body">
        ${p.label ? `<span class="project-label mono">${escapeHTML(p.label)}</span>` : ""}
        <h3>${escapeHTML(p.title)}</h3>
        <p>${escapeHTML(p.description)}</p>
        <ul class="tags mono">${p.tags.map((t) => `<li>${escapeHTML(t)}</li>`).join("")}</ul>
        ${links ? `<div class="project-links">${links}</div>` : ""}
      </div>
    </article>`;
}

function render(category) {
  const list = category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category);
  grid.innerHTML = list.map(projectCard).join("");
}

const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
filters.innerHTML = categories
  .map((c, i) => `<button class="filter${i === 0 ? " active" : ""}" data-cat="${escapeHTML(c)}">${escapeHTML(c)}</button>`)
  .join("");

filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  filters.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
  render(btn.dataset.cat);
});

render("All");

// ---------- Misc ----------
document.getElementById("year").textContent = new Date().getFullYear();

// Fade sections in on scroll
const observer = new IntersectionObserver(
  (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("visible")),
  { threshold: 0.1 }
);
document.querySelectorAll(".section").forEach((s) => observer.observe(s));
