// Copy the email address, and say whether it worked.
const button = document.querySelector<HTMLButtonElement>('#copy-email');
const status = document.querySelector<HTMLElement>('#copy-status');

button?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(button.dataset.email ?? '');
    status!.textContent = 'Email address copied.';
  } catch {
    status!.textContent = 'Copying was blocked. Select the address instead.';
  }
});

export {}; // keeps these names local to this script
