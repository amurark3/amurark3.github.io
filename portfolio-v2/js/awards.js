// Awards band: each trophy lights as its row scrolls up into view and goes dark again
// when the reader scrolls back above it. Without this script, or with reduced motion, every trophy shows lit.
{
  const prizes = [...document.querySelectorAll('.prize')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prizes.length && 'IntersectionObserver' in window && !reduced) {
    document.documentElement.classList.add('js');
    const watch = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('is-won');
        else if (e.boundingClientRect.top > 0) e.target.classList.remove('is-won');
      });
    }, { rootMargin: '0px 0px -25% 0px' });
    prizes.forEach((el) => watch.observe(el));
  } else {
    prizes.forEach((el) => el.classList.add('is-won'));
  }
}
