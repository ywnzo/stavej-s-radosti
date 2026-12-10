{
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const heroPhotos = document.querySelector('.view-photos');
  const regions = document.querySelectorAll(
    '.scope-track, .build-process-photo, .build-stages, .build-portfolio-track, .build-faq-media, .inquiry-photo',
  );
  let observer;

  function observeMotion() {
    observer?.disconnect();
    if (!motion.matches || document.hidden) return;

    // Measure against the viewport height so the trigger stays at 73% on any aspect ratio.
    const bottomInset = Math.round(document.documentElement.clientHeight * .27);
    observer = new IntersectionObserver((entries, currentObserver) => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.classList.add('scroll-entered');
        currentObserver.unobserve(target);
      }
    }, {rootMargin: `0px 0px -${bottomInset}px`});

    for (const region of regions) {
      if (region.classList.contains('scroll-entered')) continue;
      region.classList.add('scroll-ready');
      observer.observe(region);
    }
  }

  motion.addEventListener('change', observeMotion);
  document.addEventListener('visibilitychange', observeMotion);
  window.addEventListener('resize', observeMotion);
  observeMotion();

  const images = [...heroPhotos.querySelectorAll('img')];
  Promise.all(images.map(image => image.decode())).then(() => {
    let heroInView = false;
    let heroFrame = 0;
    let scrollStart = 0;
    let scrollDistance = 1;
    let lastProgress;

    function scheduleHeroScroll() {
      if (!heroInView || !motion.matches || document.hidden || heroFrame) return;
      heroFrame = requestAnimationFrame(() => {
        heroFrame = 0;
        if (!heroInView || !motion.matches || document.hidden) return;
        const progress = Math.min(1, Math.max(0, (scrollY - scrollStart) / scrollDistance));
        if (progress === lastProgress) return;
        heroPhotos.style.setProperty('--hero-scroll-progress', progress);
        lastProgress = progress;
      });
    }

    function measureHero() {
      scrollStart = Math.max(0, heroPhotos.getBoundingClientRect().top + scrollY - innerHeight * .78);
      scrollDistance = Math.min(320, Math.max(170, innerHeight * .44));
      scheduleHeroScroll();
    }

    const heroObserver = new IntersectionObserver(([entry]) => {
      heroInView = entry.isIntersecting;
      if (!heroInView) {
        heroPhotos.classList.remove('hero-opening');
        return;
      }
      if (motion.matches && entry.intersectionRatio >= .35) {
        heroPhotos.classList.add('hero-opening');
      }
      measureHero();
    }, {threshold: [0, .35]});

    heroObserver.observe(heroPhotos);
    window.addEventListener('scroll', scheduleHeroScroll, {passive: true});
    window.addEventListener('resize', measureHero);
    document.addEventListener('visibilitychange', scheduleHeroScroll);
    motion.addEventListener('change', scheduleHeroScroll);
  }, () => {
    // Keep the images in their default state if an asset cannot be decoded.
  });
}
