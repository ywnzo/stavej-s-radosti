{
  const facts = document.querySelector('.build-facts');
  const viewport = facts.querySelector('.build-facts-viewport');
  const track = facts.querySelector('.build-facts-track');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const duplicate = track.firstElementChild.cloneNode(true);
  let visible = false;

  duplicate.setAttribute('aria-hidden', 'true');
  track.append(duplicate);

  function updateMotion() {
    facts.toggleAttribute('data-marquee', motion.matches);
    facts.toggleAttribute('data-moving', motion.matches && visible && !document.hidden);
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateMotion();
  });

  observer.observe(viewport);
  document.addEventListener('visibilitychange', updateMotion);
  motion.addEventListener('change', updateMotion);
  updateMotion();
}
