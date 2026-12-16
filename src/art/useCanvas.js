import {useEffect, useRef} from 'react';

// Runs a canvas scene: sharp on any screen, paused off-screen, one still frame under reduced motion.
export function useCanvas(makeScene) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    const c = cv.getContext('2d');
    const scene = makeScene(cv);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, T = 0, last = 0, raf = 0, vis = false, warm = false;
    const frame = dt => { T += dt; c.clearRect(0, 0, w, h); scene.draw(c, w, h, T, dt); };
    const loop = now => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now; frame(dt);
      raf = vis ? requestAnimationFrame(loop) : 0;
    };
    const size = () => {
      const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      if (!r.width) return;
      w = r.width; h = r.height;
      cv.width = Math.round(w * d); cv.height = Math.round(h * d);
      c.setTransform(d, 0, 0, d, 0, 0);
      scene.resize?.(w, h);
      if (!warm) { warm = true; for (let i = 0; i < 160; i++) frame(1 / 30); } else frame(0);
    };
    const sizer = new ResizeObserver(size); sizer.observe(cv);
    const watcher = new IntersectionObserver(es => {
      vis = es[0].isIntersecting;
      if (vis && !raf && !still) { last = 0; raf = requestAnimationFrame(loop); }
    });
    watcher.observe(cv);
    return () => { sizer.disconnect(); watcher.disconnect(); cancelAnimationFrame(raf); scene.stop?.(); };
  }, []);
  return ref;
}

// The canvas draws in its own text colour (it follows the theme) with orange for what gets blocked.
export const brand = el => {
  const s = getComputedStyle(el);
  const ink = s.color.match(/\d+/g).slice(0, 3).map(Number);
  return {ink, ember: s.getPropertyValue('--brand-orange').trim() || '#e8572a', paper: s.getPropertyValue('--brand-white').trim() || '#ffffff'};
};
export const hexRgb = hex => { const n = parseInt(hex.replace('#', ''), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
export const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
export const rgba = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
export const clamp = v => Math.max(0, Math.min(1, v));
export const FONT = '500 13px Inter, system-ui, sans-serif';
export function pill(c, t, x, y, bg, fg) {
  c.font = '600 13px Inter, system-ui, sans-serif';
  const w = c.measureText(t).width + 18;
  c.beginPath(); c.roundRect ? c.roundRect(x, y - 13, w, 26, 13) : c.rect(x, y - 13, w, 26);
  c.fillStyle = bg; c.fill();
  c.fillStyle = fg; c.textBaseline = 'middle'; c.fillText(t, x + 9, y + 1); c.textBaseline = 'alphabetic';
}
