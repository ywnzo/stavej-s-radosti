const scope = document.querySelector('.scope-showcase');
const track = scope.querySelector('.scope-track');
const controls = scope.querySelector('.scope-controls');
const cards = [...track.querySelectorAll('.scope-card')];
const markers = [...controls.querySelectorAll('.scope-marker')];
const previous = controls.querySelector('.scope-prev');
const next = controls.querySelector('.scope-next');
const carouselStatus = scope.querySelector('.scope-status');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let target = null;
let settleTimer;

function snapPosition(card) {
  const centered = card.offsetLeft + (card.offsetWidth - track.clientWidth) / 2;
  return Math.max(0, Math.min(centered, track.scrollWidth - track.clientWidth));
}

function update(index, announce = false) {
  markers.forEach((marker, position) => {
    if (position === index) marker.setAttribute('aria-current', 'true');
    else marker.removeAttribute('aria-current');
  });
  if (announce && index !== current) {
    carouselStatus.textContent = cards[index].querySelector('.scope-title').textContent;
  }
  current = index;
}

function settle(announce = false) {
  const index = cards.reduce((nearest, card, candidate) =>
    Math.abs(snapPosition(card) - track.scrollLeft) < Math.abs(snapPosition(cards[nearest]) - track.scrollLeft)
      ? candidate : nearest, 0);
  target = null;
  update(index, announce);
}

function show(index) {
  target = (index + cards.length) % cards.length;
  const left = snapPosition(cards[target]);
  track.scrollTo({left, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  if (reducedMotion.matches || Math.abs(track.scrollLeft - left) < 1) settle(true);
}

previous.addEventListener('click', () => show((target ?? current) - 1));
next.addEventListener('click', () => show((target ?? current) + 1));
markers.forEach((marker, index) => marker.addEventListener('click', () => show(index)));

if ('onscrollend' in track) {
  track.addEventListener('scrollend', () => settle(true));
} else {
  track.addEventListener('scroll', () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => settle(true), 120);
  }, {passive: true});
}

new ResizeObserver(() => {
  controls.hidden = track.scrollWidth <= track.clientWidth + 1;
  settle();
}).observe(track);

for (const [index, card] of cards.entries()) {
  card.addEventListener('toggle', () => {
    if (card.open && !controls.hidden) show(index);
  });

  card.addEventListener('keydown', event => {
    if (event.key === 'Escape' && card.open) {
      card.open = false;
      card.querySelector('summary').focus();
    }
  });
}
