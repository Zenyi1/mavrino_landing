import {useCanvas, brand, hexRgb, rgba} from './useCanvas';

// The first circle, and the ones below it: a funnel of rings in perspective, streams of light
// circling each one, all descending to the watched core. Follows the pointer.
function scene(cv) {
  const RINGS = 7;
  const dots = Array.from({length: RINGS}, (_, k) =>
    Array.from({length: 26 + (RINGS - k) * 10}, () => ({a: Math.random() * Math.PI * 2, s: 0.4 + Math.random() * 0.8})));
  let px = 0, py = 0, tx = 0, ty = 0;
  const move = e => { const r = cv.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; };
  addEventListener('pointermove', move, {passive: true});
  return {
    stop() { removeEventListener('pointermove', move); },
    draw(c, w, h, T, dt) {
      const b = brand(cv), CO = hexRgb(b.cobalt), SG = hexRgb(b.signal), PA = hexRgb(b.paper);
      px += (tx - px) * Math.min(1, dt * 3); py += (ty - py) * Math.min(1, dt * 3);
      // The funnel ends in the dot of the wordmark's i.
      const dot = cv.parentElement.querySelector('.tittle'), cr = cv.getBoundingClientRect();
      let coreX = w / 2, coreY = h * 0.7;
      if (dot) { const r = dot.getBoundingClientRect(); coreX = r.left - cr.left + r.width / 2; coreY = r.top - cr.top + r.height / 2; }
      const R = Math.min(w * 0.47, 720), tilt = 0.26 + py * 0.1;
      const text = cv.parentElement.querySelector('.finale-text');
      const below = text ? text.getBoundingClientRect().bottom - cr.top + R * tilt + 24 : coreY * 0.4;
      const span = Math.max(coreY * 0.3, coreY - below);
      const topX = w / 2 + px * 50, topY = coreY - span;
      for (let k = 0; k < RINGS; k++) {
        const f = k / RINGS, e = f ** 0.8;
        const x = topX + (coreX - topX) * e, y = topY + span * e, r = R * (1 - e) ** 1.25 + 14 * e, ry = r * tilt;
        const first = k === 0;
        c.lineWidth = first ? 2 : 1.2;
        c.strokeStyle = first ? rgba(PA, 0.35) : rgba(CO, 0.4 + 0.45 * f);
        c.beginPath(); c.ellipse(x, y, r, ry, 0, 0, Math.PI * 2); c.stroke();
        const dir = k % 2 ? -1 : 1, sp = (0.12 + k * 0.06) * dir;
        for (const d of dots[k]) {
          d.a += dt * sp * d.s;
          const front = (Math.sin(d.a) + 1) / 2;
          c.fillStyle = rgba(first ? PA : CO, (first ? 0.15 : 0.3) + front * 0.7);
          c.beginPath(); c.arc(x + Math.cos(d.a) * r, y + Math.sin(d.a) * ry, 1.2 + front * 1.8, 0, 7); c.fill();
        }
      }
      // Falling light: signals descending the funnel into the core.
      for (let i = 0; i < 14; i++) {
        const t = (T * 0.22 + i / 14) % 1, e = t ** 1.6, a = i * 2.4 + T * 0.3;
        const r = R * (1 - e) ** 1.25, x = topX + (coreX - topX) * e + Math.cos(a) * r, y = topY + span * e + Math.sin(a) * r * tilt;
        c.fillStyle = rgba(t > 0.82 ? SG : PA, Math.sin(t * Math.PI) * 0.9);
        c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill();
      }
      for (const off of [0, 0.5]) {
        const p = ((T * 0.5) + off) % 1, rr = 10 + p * R * 0.3;
        c.strokeStyle = rgba(SG, (1 - p) * 0.7); c.lineWidth = 2;
        c.beginPath(); c.ellipse(coreX, coreY, rr, rr * tilt, 0, 0, Math.PI * 2); c.stroke();
      }
      const g = c.createRadialGradient(coreX, coreY, 0, coreX, coreY, 90);
      g.addColorStop(0, rgba(SG, 0.5)); g.addColorStop(1, rgba(SG, 0));
      c.fillStyle = g; c.beginPath(); c.arc(coreX, coreY, 90, 0, 7); c.fill();
    },
  };
}

export function Circles() {
  const ref = useCanvas(scene);
  return <canvas ref={ref} className="art circles-art" aria-hidden="true" />;
}
