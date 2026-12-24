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

/* A tiny, safe, fixed-command profile terminal — no arbitrary code evaluation. */
const profileCommands = {
  whoami: ["Govind Upadhyay","BCA student\nAspiring software developer\nLearning by building real projects."],
  skills: ["My toolkit","Python · Java · C · C++\nJavaScript · HTML · CSS · SQL\nData Analytics · Data Structures"],
  mission: ["Learn. Build. Improve.","Solve real problems.\nUnderstand how software works.\nGrow into a professional developer."]
};
const terminalButtons = document.querySelectorAll(".terminal-command");
terminalButtons.forEach(button => button.addEventListener("click", () => {
  const cmd = button.dataset.command;
  if (!Object.hasOwn(profileCommands, cmd)) return;
  document.querySelector("#terminal-command").textContent = cmd;
  const output = document.querySelector("#terminal-output");
  const answer = document.createElement("p");
  answer.className = "terminal-answer";
  answer.textContent = profileCommands[cmd][0];
  const details = document.createElement("p");
  details.style.whiteSpace = "pre-line";
  details.textContent = profileCommands[cmd][1];
  output.replaceChildren(answer, details);
  terminalButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
}));
/* Stack example. push and pop operate on the end of a JavaScript array. */
const stack = ["10", "20", "30"];
const stackForm = document.querySelector("#stack-form");
const stackInput = document.querySelector("#stack-value");
const stackList = document.querySelector("#stack-list");
const feedback = document.querySelector("#stack-feedback");
const popButton = document.querySelector("#pop-stack");
const pushButton = stackForm.querySelector("button");
function renderStack(message) {
  stackList.replaceChildren(...[...stack].reverse().map(value => {
    const item = document.createElement("li");
    item.textContent = value;
    return item;
  }));
  popButton.disabled = stack.length === 0;
  pushButton.disabled = stack.length >= 6;
  feedback.textContent = message + " " + (stack.length ? "Top: " + stack.at(-1) + ". Size: " + stack.length + "." : "The stack is empty.");
}
stackForm.addEventListener("submit", event => {
  event.preventDefault();
  const value = stackInput.value.trim();
  if (!value || stack.length >= 6) { feedback.textContent = "Enter a value or pop an item first (maximum 6)."; return; }
  stack.push(value);
  stackInput.value = "";
  renderStack("Pushed " + value + ".");
});
popButton.addEventListener("click", () => {
  if (stack.length) renderStack("Popped " + stack.pop() + ".");
});
document.querySelector("#clear-stack").addEventListener("click", () => {
  stack.length = 0;
  stack.push("10", "20", "30");
  renderStack("Reset to the starting stack.");
});
