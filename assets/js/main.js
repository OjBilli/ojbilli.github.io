const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') root.dataset.theme = 'dark';
updateThemeIcon();

function updateThemeIcon() {
  const dark = root.dataset.theme === 'dark';
  themeIcon.textContent = dark ? '☼' : '◐';
  themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}

themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  if (next === 'light') delete root.dataset.theme;
  else root.dataset.theme = next;
  localStorage.setItem('portfolio-theme', next);
  updateThemeIcon();
});

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('[data-placeholder-link]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    alert('Add your LinkedIn profile URL in index.html before publishing.');
  });
});
document.getElementById('year').textContent = new Date().getFullYear();
