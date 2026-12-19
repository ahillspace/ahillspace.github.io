const tour = document.querySelector('#tour');
const steps = [...tour.querySelectorAll('[aria-pressed]')];
const captions = tour.querySelector('.captions');
const screens = tour.querySelectorAll('.screen');
const playback = tour.querySelector('.play');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let timer;

function show(index) {
  current = index;
  tour.dataset.step = index + 1;
  steps.forEach((step, i) => {
    step.setAttribute('aria-pressed', i === index);
    captions.children[i].setAttribute('aria-hidden', i !== index);
    screens[i].hidden = i !== index;
  });
}

function pause() {
  clearInterval(timer);
  timer = undefined;
  tour.classList.remove('playing');
  playback.setAttribute('aria-label', 'Play tour');
  captions.setAttribute('aria-live', 'polite');
}

function play() {
  pause();
  if (current === steps.length - 1) show(0);
  captions.setAttribute('aria-live', 'off');
  tour.classList.add('playing');
  playback.setAttribute('aria-label', 'Pause tour');
  timer = setInterval(() => {
    if (current === steps.length - 1) pause();
    else show(current + 1);
  }, 8500);
}

steps.forEach((step, i) => step.addEventListener('click', () => { pause(); show(i); }));
screens.forEach(screen => screen.addEventListener('focus', pause));
playback.addEventListener('click', () => timer ? pause() : play());
document.querySelector('.tour-link').addEventListener('click', () => {
  show(0);
  if (!reduced.matches) play();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
reduced.addEventListener('change', pause);
new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) pause();
}).observe(tour);
show(0);
tour.querySelector('.controls').hidden = false;
