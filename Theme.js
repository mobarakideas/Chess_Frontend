
const toggle = document.getElementById('themeToggle');
const body = document.body;

window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  body.classList.remove('light-mode', 'dark-mode');
  body.classList.add(`${savedTheme}-mode`);
  toggle.checked = savedTheme === 'dark';
});

toggle.addEventListener('change', () => {
  if (toggle.checked) {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
  } else {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    localStorage.setItem('theme', 'light');
  }
});
