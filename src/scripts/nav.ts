// Mobile menu, in-page links and header border.
const header = document.querySelector<HTMLElement>('#header');
const links = document.querySelector<HTMLElement>('#nav-links');
const menu = document.querySelector<HTMLButtonElement>('#menu-toggle');

function setMenu(open: boolean) {
  links?.toggleAttribute('data-open', open);
  menu?.setAttribute('aria-expanded', String(open));
}

menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));

addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menu?.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  menu.focus();
});

// Scroll to sections without writing #section into the address
document.addEventListener('click', (event) => {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  const target = link && document.querySelector<HTMLElement>(link.getAttribute('href')!);
  if (!target) return;
  event.preventDefault();
  setMenu(false);
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true }); // keyboard users continue from here
  target.scrollIntoView({ block: 'start' });
});

const onScroll = () => header?.toggleAttribute('data-scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

export {}; // keeps these names local to this script
