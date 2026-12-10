{
  const portfolio = document.querySelector('.build-portfolio');
  const track = portfolio.querySelector('.build-portfolio-track');
  const projects = [...track.children];
  const controls = portfolio.querySelector('.build-portfolio-controls');
  const markers = [...controls.querySelectorAll('[data-portfolio-marker]')];
  const [previous, next] = controls.querySelectorAll('.scope-step');
  const status = portfolio.querySelector('.scope-status');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let current = 1;
  let target = null;
  let settling;

  function centerPosition(project) {
    return project.offsetLeft + (project.offsetWidth - track.clientWidth) / 2;
  }

  function goTo(index, smooth = motion.matches) {
    target = (index + projects.length) % projects.length;
    const left = centerPosition(projects[target]);
    track.scrollTo({left, behavior: smooth ? 'smooth' : 'instant'});
    if (Math.abs(track.scrollLeft - left) < 1) settle();
  }

  function settle() {
    const index = projects.reduce((nearest, project, candidate) =>
      Math.abs(centerPosition(project) - track.scrollLeft) < Math.abs(centerPosition(projects[nearest]) - track.scrollLeft)
        ? candidate : nearest, 0);
    target = null;
    markers.forEach((marker, position) => {
      if (position === index) marker.setAttribute('aria-current', 'true');
      else marker.removeAttribute('aria-current');
    });
    if (current !== index) {
      status.textContent = projects[index].querySelector('h3').textContent;
    }
    current = index;
  }

  previous.addEventListener('click', () => goTo((target ?? current) - 1));
  next.addEventListener('click', () => goTo((target ?? current) + 1));
  markers.forEach((marker, index) => marker.addEventListener('click', () => goTo(index)));

  if ('onscrollend' in track) {
    track.addEventListener('scrollend', settle);
  } else {
    track.addEventListener('scroll', () => {
      clearTimeout(settling);
      settling = setTimeout(settle, 120);
    }, {passive: true});
  }

  const resize = new ResizeObserver(() => goTo(target ?? current, false));
  resize.observe(track);
  controls.hidden = false;
}
