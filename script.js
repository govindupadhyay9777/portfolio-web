const themeButton = document.querySelector("#theme");
const year = document.querySelector("#year");
let darkMode = false;
try {
  darkMode = localStorage.getItem("govind-portfolio-theme") === "dark";
} catch (_) {
  // Storage may be blocked; the theme toggle still works.
}
function applyTheme() {
  document.body.classList.toggle("dark", darkMode);
  themeButton.setAttribute("aria-pressed", String(darkMode));
  themeButton.setAttribute("aria-label", darkMode ? "Switch to light mode" : "Switch to dark mode");
  themeButton.querySelector(".theme-label").textContent = darkMode ? "Light mode" : "Dark mode";
  themeButton.querySelector(".theme-symbol").textContent = darkMode ? "☀" : "◐";
}
applyTheme();
themeButton.addEventListener("click", () => {
  darkMode = !darkMode;
  applyTheme();
  try { localStorage.setItem("govind-portfolio-theme", darkMode ? "dark" : "light"); } catch (_) {}
});
year.textContent = new Date().getFullYear();
