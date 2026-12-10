{
  const header = document.querySelector('.vyhled .site');
  const root = document.documentElement;

  header.addEventListener('click', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!event.target.closest('a[href^="#"]')) return;

    // Let the browser follow the anchor with smooth scrolling for this click.
    root.classList.add('vyhled-nav-scroll');
    setTimeout(() => root.classList.remove('vyhled-nav-scroll'), 0);
  });
}
