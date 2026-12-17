// The racing line: one path down the page, drawn as far as the visitor has scrolled,
// with a car at its tip. Each chapter's year, and each award trophy, fills red as the car passes it.
// Without this script the page is complete: every chapter shows and no line is drawn.
{
  const journey = document.querySelector('.journey');
  const svg = journey && journey.querySelector('.track');
  if (svg) {
    const root = document.documentElement;
    const edge = svg.querySelector('.track__edge');
    const road = svg.querySelector('.track__road');
    const line = svg.querySelector('.track__line');
    const car = svg.querySelector('.car');
    const chapters = [...journey.querySelectorAll('.chapter')];
    const trophies = [...journey.querySelectorAll('.trophy')];
    const reveals = [...journey.querySelectorAll('.chapter__body')];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = window.matchMedia('(max-width: 60rem)');

    const SAMPLES = 600;
    let length = 0;
    let samples = [];   // { l, y } along the path, y never decreasing
    let triggers = [];  // y at which each chapter counts as passed
    let trophyAt = [];  // y at which each trophy lights

    root.classList.add('js');

    const offsetIn = (el, box) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
    };

    // A curve between two points with vertical tangents at both ends, so y only ever increases.
    const segment = (a, b) => {
      if (Math.abs(a.x - b.x) < 0.5) return ` L ${b.x} ${b.y}`;
      const k = (b.y - a.y) / 2;
      return ` C ${a.x} ${a.y + k} ${b.x} ${b.y - k} ${b.x} ${b.y}`;
    };

    const build = () => {
      const box = journey.getBoundingClientRect();
      const list = journey.querySelector('.chapters');
      const pad = parseFloat(getComputedStyle(list).paddingLeft) || 0;
      const content = offsetIn(list, box);
      const laneL = narrow.matches ? content.x + pad - 6 : content.x + pad / 2;
      const laneR = narrow.matches ? content.x + pad + 22 : content.x + content.w - pad / 2;
      const centre = narrow.matches ? laneL : box.width / 2;
      const inset = narrow.matches ? 40 : 110;

      const pts = [{ x: centre, y: 0 }];
      triggers = chapters.map((ch, i) => {
        const c = offsetIn(ch, box);
        const x = ch.classList.contains('chapter--left') ? laneL : laneR;
        pts.push({ x, y: c.y + inset }, { x, y: c.y + c.h - inset });
        const year = ch.querySelector('.chapter__year');
        const yr = offsetIn(year, box);
        return yr.y + yr.h / 2;
      });
      trophyAt = trophies.map((t) => { const r = offsetIn(t, box); return r.y + r.h / 2; });
      const flag = journey.querySelector('.apex--finish');
      const fin = flag ? offsetIn(flag, box) : { y: box.height - 40 };
      pts.push({ x: centre, y: fin.y });

      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i += 1) d += segment(pts[i - 1], pts[i]);

      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
      [edge, road, line].forEach((p) => p.setAttribute('d', d));

      length = line.getTotalLength();
      line.style.strokeDasharray = `${length} ${length}`;
      samples = [];
      let maxY = 0;
      for (let i = 0; i <= SAMPLES; i += 1) {
        const l = (length * i) / SAMPLES;
        maxY = Math.max(maxY, line.getPointAtLength(l).y);
        samples.push({ l, y: maxY });
      }
      root.classList.add('has-track');
      journey.classList.add('has-track');
    };

    // Path length at which the line reaches height y (binary search over the samples).
    const lengthAt = (y) => {
      if (!samples.length) return 0;
      if (y <= samples[0].y) return 0;
      const end = samples[samples.length - 1];
      if (y >= end.y) return end.l;
      let lo = 0;
      let hi = samples.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (samples[mid].y < y) lo = mid; else hi = mid;
      }
      const a = samples[lo];
      const b = samples[hi];
      const t = b.y === a.y ? 0 : (y - a.y) / (b.y - a.y);
      return a.l + t * (b.l - a.l);
    };

    const update = () => {
      if (!length) return;
      const box = journey.getBoundingClientRect();
      const scrollable = document.documentElement.scrollHeight > window.innerHeight + 40;
      const still = reduced.matches || !scrollable;
      const y = still ? Infinity : window.innerHeight * 0.62 - box.top;
      const l = lengthAt(y);
      line.style.strokeDashoffset = `${length - l}`;

      if (still) {
        car.style.display = 'none';
      } else {
        const p = line.getPointAtLength(l);
        const q = line.getPointAtLength(Math.min(length, l + 2));
        const r = line.getPointAtLength(Math.max(0, l - 2));
        const angle = (Math.atan2(q.y - r.y, q.x - r.x) * 180) / Math.PI;
        car.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${angle})`);
        car.style.display = '';
      }

      triggers.forEach((ty, i) => {
        const passed = y >= ty;
        chapters[i].classList.toggle('is-passed', passed);
      });
      trophyAt.forEach((ty, i) => trophies[i].classList.toggle('is-won', y >= ty));
    };

    let queued = false;
    const schedule = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; update(); });
    };
    const rebuild = () => {
      try { build(); update(); } catch (err) {
        console.error('Racing line could not be drawn:', err);
        root.classList.remove('has-track');
      }
    };

    if ('IntersectionObserver' in window) {
      const seen = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -12% 0px' });
      reveals.forEach((el) => seen.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-in'));
    }

    rebuild();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(rebuild).observe(journey);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuild);
    reduced.addEventListener('change', rebuild);
    narrow.addEventListener('change', rebuild);
  }
}
