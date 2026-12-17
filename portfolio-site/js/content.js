// Shared by the concept pages: each award trophy lights as it scrolls up into view and goes dark
// again when the reader scrolls back above it. Without this script, or with reduced motion, every trophy shows lit.
{
  const cups = [...document.querySelectorAll('.trophy, .prize')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (cups.length && 'IntersectionObserver' in window && !reduced) {
    document.documentElement.classList.add('js-lit');
    const watch = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('is-won');
        else if (e.boundingClientRect.top > 0) e.target.classList.remove('is-won');
      });
    }, { rootMargin: '0px 0px -25% 0px' });
    cups.forEach((el) => watch.observe(el));
  }
}
