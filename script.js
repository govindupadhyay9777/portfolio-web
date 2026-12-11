const theme = document.querySelector('#theme');
function setTheme(light) {
  document.body.classList.toggle('light', light);
  theme.textContent = light ? '☾' : '☀';
  theme.setAttribute('aria-pressed', String(light));
}
let light = false;
try { light = localStorage.getItem('portfolio-theme') === 'light'; } catch (error) {}
setTheme(light);
theme.addEventListener('click', () => {
  light = !light;
  setTheme(light);
  try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark'); } catch (error) {}
});
document.querySelector('#year').textContent = new Date().getFullYear();
