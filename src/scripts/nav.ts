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

// Progress line, active-section underline and timeline fill
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress = document.querySelector<HTMLElement>('#progress');
const indicator = document.querySelector<HTMLElement>('#indicator');
const timeline = document.querySelector<HTMLElement>('#timeline');
const fill = document.querySelector<HTMLElement>('#rail-fill');
const entries = document.querySelectorAll<HTMLElement>('.entry');
// Only links whose section is on this page (the 404 page has none)
const spies = [...(links?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ?? [])].map(
  (link) => ({ link, section: document.querySelector(link.getAttribute('href')!)! }),
);
let active: HTMLAnchorElement | undefined;

function moveIndicator() {
  if (!indicator) return;
  indicator.style.opacity = active ? '1' : '0';
  if (!active) return;
  indicator.style.width = `${active.offsetWidth - 24}px`;
  indicator.style.translate = `${active.parentElement!.offsetLeft + 12}px`;
}

function update() {
  const max = document.documentElement.scrollHeight - innerHeight;
  header?.toggleAttribute('data-scrolled', scrollY > 8);
  if (progress) progress.style.scale = `${max > 0 ? scrollY / max : 0} 1`;

  let current = spies.findLast(
    ({ section }) => section.getBoundingClientRect().top < innerHeight * 0.4,
  )?.link;
  if (max > 0 && scrollY >= max - 2) current = spies.at(-1)?.link;
  if (current !== active) {
    active?.removeAttribute('aria-current');
    current?.setAttribute('aria-current', 'location');
    active = current;
    moveIndicator();
  }

  if (!timeline || !fill) return;
  const line = innerHeight * 0.65;
  const box = timeline.getBoundingClientRect();
  fill.style.scale = `1 ${calm ? 1 : Math.min(1, Math.max(0, (line - box.top) / box.height))}`;
  entries.forEach((entry) => {
    const lit = calm || entry.getBoundingClientRect().top < line;
    entry.toggleAttribute('data-lit', lit);
    entry.toggleAttribute('data-dim', !lit);
  });
}

let queued = false;
addEventListener(
  'scroll',
  () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  },
  { passive: true },
);
addEventListener('resize', () => {
  update();
  moveIndicator();
});
document.fonts.ready.then(moveIndicator); // link widths change when the font arrives
update();

export {}; // keeps these names local to this script
