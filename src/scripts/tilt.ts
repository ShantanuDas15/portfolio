// Pointer glow and slight tilt on project cards. Mouse and trackpad only.
const still =
  matchMedia('(prefers-reduced-motion: reduce)').matches ||
  !matchMedia('(hover: hover) and (pointer: fine)').matches;

if (!still) {
  document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    const set = (name: string, value: string) => card.style.setProperty(name, value);
    card.addEventListener('pointermove', (event) => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      // The slider and player must hold still while in use
      const flat = (event.target as Element).closest('[data-media]');
      set('--mx', `${x * 100}%`);
      set('--my', `${y * 100}%`);
      set('--ry', flat ? '0deg' : `${(x - 0.5) * 4}deg`);
      set('--rx', flat ? '0deg' : `${(0.5 - y) * 3}deg`);
    });
    card.addEventListener('pointerleave', () => {
      set('--rx', '0deg');
      set('--ry', '0deg');
    });
  });
}

export {};
