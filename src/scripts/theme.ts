// Light and dark toggle. The saved choice is applied in the page head.
const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('#theme-toggle');

function label() {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  button?.setAttribute('aria-label', `Switch to ${next} theme`);
}

button?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage can be blocked; the toggle still works for this visit
  }
  label();
});

label();

export {}; // keeps these names local to this script
