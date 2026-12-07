// Scroll fade and slide, staggered tags, and the metric count-up and bars.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function countUp(el: HTMLElement) {
  const text = el.textContent!;
  const end = Number(text.replace(/,/g, ''));
  const digits = text.split('.')[1]?.length ?? 0;
  const format = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  const start = performance.now();
  const step = (now: number) => {
    const k = Math.min(1, Math.max(0, now - start) / 1100);
    el.textContent = k < 1 ? format.format(end * (1 - (1 - k) ** 3)) : text;
    if (k < 1) requestAnimationFrame(step);
  };
  step(start);
}

if (!calm && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.removeAttribute('data-wait');
        target.setAttribute('data-in', '');
        target.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
      }
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) el.setAttribute('data-wait', '');
    observer.observe(el);
  });
}

export {}; // keeps these names local to this script
