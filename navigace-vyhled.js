{
  const header = document.querySelector('.vyhled .site');
  const root = document.documentElement;
  const menu = document.getElementById('site-menu');
  const toggle = header.querySelector('.site-menu-toggle');
  const mobile = matchMedia('(max-width: 700px)');
  const nativePopover = typeof menu.showPopover === 'function';

  function setFallbackMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }

  function syncLayout() {
    if (!nativePopover) {
      setFallbackMenu(!mobile.matches);
      return;
    }

    if (mobile.matches) menu.setAttribute('popover', 'auto');
    else menu.removeAttribute('popover');
  }

  if (nativePopover) {
    menu.addEventListener('beforetoggle', ({newState}) => {
      if (newState === 'open') {
        const bottom = header.getBoundingClientRect().bottom + 8;
        menu.style.setProperty('--site-menu-top', bottom + 'px');
      }
    });
    menu.addEventListener('toggle', ({newState}) => {
      toggle.setAttribute('aria-expanded', String(newState === 'open'));
    });
  } else {
    toggle.addEventListener('click', () => setFallbackMenu(menu.hidden));
    document.addEventListener('pointerdown', event => {
      if (mobile.matches && !menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) {
        setFallbackMenu(false);
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !mobile.matches || menu.hidden) return;
      setFallbackMenu(false);
      toggle.focus();
    });
  }

  syncLayout();
  header.classList.add('site-menu-ready');
  mobile.addEventListener('change', syncLayout);

  header.addEventListener('click', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link) return;

    if (mobile.matches && menu.contains(link)) {
      if (nativePopover) menu.hidePopover();
      else setFallbackMenu(false);
    }

    if (!link.matches('[href^="#"]')) return;

    // Let the browser follow the anchor with smooth scrolling for this click.
    root.classList.add('vyhled-nav-scroll');
    setTimeout(() => root.classList.remove('vyhled-nav-scroll'), 0);
  });
}
