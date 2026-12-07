// Play or pause the voice sample and light the waveform as it plays.
const player = document.querySelector<HTMLElement>('.voice');
const audio = player?.querySelector('audio');
const button = player?.querySelector('button');

if (player && audio && button) {
  const bars = player.querySelectorAll('i');
  const icon = button.querySelector('path')!;
  const status = player.querySelector('[role="status"]')!;

  const paint = () => {
    const done = audio.currentTime / (audio.duration || Infinity);
    bars.forEach((bar, i) =>
      bar.toggleAttribute('data-on', !audio.paused && i / bars.length <= done),
    );
    if (!audio.paused) requestAnimationFrame(paint);
  };
  const show = () => {
    const playing = !audio.paused;
    icon.setAttribute('d', playing ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M4 2.5v11l9-5.5z');
    button.setAttribute('aria-label', playing ? 'Pause voice sample' : 'Play voice sample');
    paint();
  };

  audio.addEventListener('play', show);
  audio.addEventListener('pause', show);
  button.addEventListener('click', async () => {
    status.textContent = '';
    if (!audio.paused) return audio.pause();
    try {
      await audio.play();
    } catch {
      status.textContent = 'The audio could not be played.';
    }
  });
}

export {};
