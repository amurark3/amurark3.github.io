// Transit map: one route through every station, drawn metro-style with 45-degree lane changes.
// A train rides the route as the reader scrolls: it waits at a station while that chapter is read,
// then travels to the next one. Without this script the map is hidden and the stations read as a list.
{
  const NS = 'http://www.w3.org/2000/svg';
  const root = document.documentElement;
  const svg = document.querySelector('.map__svg');
  const frame = document.querySelector('.map__frame');
  const stations = [...document.querySelectorAll('.station')];
  const sideways = window.matchMedia('(max-width: 60rem)');
  const LANE = { edu: 0, work: 1 };
  const LANES = 2;
  const HOLD = 0.55; // share of each chapter the train spends waiting at its station

  /** @type {{ pts: {x:number,y:number}[], cum: number[], at: number[], segs: {base:SVGPathElement, fill:SVGPathElement, len:number}[], stops: SVGGElement[], train: SVGGElement } | null} */
  let route = null;

  const el = (name, attrs = {}, parent = svg) => {
    const node = document.createElementNS(NS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    parent.appendChild(node);
    return node;
  };

  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2);

  // Station positions: along the main axis in order, across it by line.
  const layout = (w, h) => {
    const n = stations.length;
    if (sideways.matches) {
      const m = 22;
      const step = (w - 2 * m) / (n - 1);
      const laneGap = Math.min(16, step * 0.38);
      return stations.map((s, i) => ({ x: m + i * step, y: 18 + LANE[s.dataset.line] * laneGap, main: 'x' }));
    }
    const m = 24;
    const step = (h - 2 * m) / (n - 1);
    return stations.map((s, i) => ({ x: 18 + LANE[s.dataset.line] * 26, y: m + i * step, main: 'y' }));
  };

  // Points between two stations: straight along the lane, then a 45-degree change of lane at the midpoint.
  const legPoints = (a, b) => {
    const horiz = a.main === 'x';
    const cross = horiz ? b.y - a.y : b.x - a.x;
    if (Math.abs(cross) < 0.5) return [b];
    const mid = horiz ? (a.x + b.x) / 2 : (a.y + b.y) / 2;
    const d = Math.abs(cross) / 2;
    return horiz
      ? [{ x: mid - d, y: a.y }, { x: mid + d, y: b.y }, b]
      : [{ x: a.x, y: mid - d }, { x: b.x, y: mid + d }, b];
  };

  const dist = (p, q) => Math.hypot(q.x - p.x, q.y - p.y);
  const toD = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

  const build = () => {
    const w = frame.clientWidth;
    const h = frame.clientHeight;
    if (!w || !h) return;
    svg.replaceChildren();
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const at = layout(w, h);

    const pts = [at[0]];
    const stationIndex = [0];
    const legs = [];
    for (let i = 1; i < at.length; i += 1) {
      const leg = [at[i - 1], ...legPoints(at[i - 1], at[i])];
      legs.push(leg);
      pts.push(...leg.slice(1));
      stationIndex.push(pts.length - 1);
    }
    const cum = [0];
    for (let i = 1; i < pts.length; i += 1) cum.push(cum[i - 1] + dist(pts[i - 1], pts[i]));

    const segs = legs.map((leg, i) => {
      const line = stations[i + 1].dataset.line;
      const d = toD(leg);
      const base = el('path', { d, class: `seg seg--base seg--${line}` });
      const fill = el('path', { d, class: `seg seg--${line}` });
      const len = leg.slice(1).reduce((sum, p, k) => sum + dist(leg[k], p), 0);
      fill.style.strokeDasharray = `${len} ${len}`;
      fill.style.strokeDashoffset = `${len}`;
      return { base, fill, len };
    });

    const stops = at.map((p, i) => {
      const s = stations[i];
      const g = el('g', { class: s.classList.contains('station--current') ? 'stop stop--now' : 'stop' });
      const a = el('a', { href: `#${s.id}`, tabindex: '-1' }, g);
      el('circle', { cx: p.x, cy: p.y, r: 8 }, a);
      if (p.main === 'x') {
        const t = el('text', { x: p.x, y: 18 + (LANES - 1) * 16 + 24, 'text-anchor': 'middle', class: 'stop__year' }, a);
        t.textContent = s.dataset.year;
      } else {
        const tx = 18 + (LANES - 1) * 26 + 28;
        const y = el('text', { x: tx, y: p.y - 3, class: 'stop__year' }, a);
        y.textContent = s.dataset.year;
        const n = el('text', { x: tx, y: p.y + 13 }, a);
        n.textContent = s.dataset.short;
      }
      return g;
    });

    const train = el('g', { class: 'train' });
    el('rect', { x: -12, y: -7, width: 24, height: 14, rx: 6 }, train);
    el('rect', { x: -6, y: -3, width: 4, height: 6, rx: 1, class: 'train__window' }, train);
    el('rect', { x: 2, y: -3, width: 4, height: 6, rx: 1, class: 'train__window' }, train);

    route = { pts, cum, at: stationIndex.map((k) => cum[k]), segs, stops, train };
  };

  const pointAt = (len) => {
    const { pts, cum } = route;
    let k = 1;
    while (k < cum.length - 1 && cum[k] < len) k += 1;
    const a = pts[k - 1];
    const b = pts[k];
    const span = cum[k] - cum[k - 1] || 1;
    const t = clamp((len - cum[k - 1]) / span);
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, angle: Math.atan2(b.y - a.y, b.x - a.x) };
  };

  const update = () => {
    if (!route) return;
    const anchor = window.innerHeight * (sideways.matches ? 0.4 : 0.5);
    const tops = stations.map((s) => s.getBoundingClientRect().top);
    let current = -1;
    tops.forEach((t, i) => { if (t <= anchor) current = i; });
    const last = stations.length - 1;
    const scrollable = root.scrollHeight > window.innerHeight + 40;

    let len = 0;
    if (!scrollable) {
      current = last;
      len = route.at[last];
    } else if (current >= last) {
      len = route.at[last];
    } else if (current >= 0) {
      const t = (anchor - tops[current]) / (tops[current + 1] - tops[current]);
      const travel = ease(clamp((t - HOLD) / (1 - HOLD)));
      len = route.at[current] + travel * (route.at[current + 1] - route.at[current]);
    }

    route.segs.forEach((s, i) => {
      const frac = clamp((len - route.at[i]) / (route.at[i + 1] - route.at[i] || 1));
      s.fill.style.strokeDashoffset = `${s.len * (1 - frac)}`;
    });
    route.stops.forEach((g, i) => {
      g.classList.toggle('is-visited', i < current);
      g.classList.toggle('is-current', i === Math.max(0, current));
    });
    stations.forEach((s, i) => s.classList.toggle('is-current', i === current));

    const p = pointAt(len);
    const deg = (p.angle * 180) / Math.PI;
    route.train.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
    route.train.style.display = scrollable ? '' : 'none';
  };

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  const rebuild = () => {
    try {
      build();
      update();
    } catch (err) {
      console.error('Route map could not be drawn:', err);
      root.classList.remove('has-map');
    }
  };

  if (svg && frame && stations.length > 1) {
    root.classList.add('has-map');
    rebuild();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(rebuild).observe(frame);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuild);
    sideways.addEventListener('change', rebuild);
  }
}
