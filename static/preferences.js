const controls = document.querySelector(".controls");
function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}
controls.querySelectorAll("[data-lang]").forEach(link => {
  link.addEventListener("click", () => save("resume-lang", link.dataset.lang));
});
const toggle = controls.querySelector(".theme");
const system = matchMedia("(prefers-color-scheme: dark)");
let choice;
try { choice = localStorage.getItem("resume-theme"); } catch {}
function renderTheme() {
  const dark = choice ? choice === "dark" : system.matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  toggle.setAttribute("aria-pressed", String(dark));
}
toggle.hidden = false;
toggle.onclick = () => {
  choice = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  save("resume-theme", choice);
  renderTheme();
};
system.addEventListener("change", renderTheme);
renderTheme();
