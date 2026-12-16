import {useCanvas, brand, hexRgb, mix, rgba, pill, FONT} from './useCanvas';

// A network passes signals from input to output; a probe on its middle layer blocks off-task ones.
function scene(cv) {
  const L = [4, 7, 9, 7, 3], P = 2, rnd = n => Math.floor(Math.random() * n);
  let N = [], parts = [], bursts = [], acc = 0, flash = 0, lastBurst = null;
  const pos = (l, i, T) => { const n = N[l][i]; return [n.x, n.y + Math.sin(T * 0.8 + l * 1.7 + i) * 3]; };
  return {
    resize(w, h) {
      const px = Math.max(28, w * 0.07), py = 72;
      N = L.map((n, l) => {
        const x = px + (w - 2 * px) * l / (L.length - 1);
        const gap = Math.min((h - 2 * py) / (n - 1), 62);
        return Array.from({length: n}, (_, i) => ({x, y: h / 2 + (i - (n - 1) / 2) * gap, hz: 0}));
      });
    },
    draw(c, w, h, T, dt) {
      const b = brand(cv), W = hexRgb(b.paper), R = hexRgb(b.signal);
      acc += dt;
      while (acc > 0.085) {
        acc -= 0.085;
        parts.push({l: 0, i: rnd(L[0]), j: rnd(L[1]), t: 0, s: 0.75 + Math.random() * 0.55, bad: Math.random() < 0.13});
      }
      c.lineWidth = 1; c.strokeStyle = rgba(W, 0.13); c.beginPath();
      for (let l = 0; l < L.length - 1; l++)
        for (let i = 0; i < L[l]; i++)
          for (let j = 0; j < L[l + 1]; j++) {
            const a = pos(l, i, T), q = pos(l + 1, j, T);
            c.moveTo(a[0], a[1]); c.lineTo(q[0], q[1]);
          }
      c.stroke();

      flash = Math.max(0, flash - dt * 1.5);
      const top = pos(P, 0, T)[1] - 36, bot = pos(P, L[P] - 1, T)[1] + 36, bx = N[P][0].x;
      c.setLineDash([5, 6]); c.lineWidth = 2;
      c.strokeStyle = rgba(mix(W, R, flash), 0.55 + flash * 0.45);
      c.beginPath(); c.roundRect ? c.roundRect(bx - 27, top, 54, bot - top, 27) : c.rect(bx - 27, top, 54, bot - top); c.stroke();
      c.setLineDash([]);
      c.font = FONT; c.textAlign = 'center'; c.fillStyle = rgba(W, 0.85);
      c.fillText('probe', bx, top - 12);
      c.fillStyle = rgba(W, 0.6);
      c.fillText('input', N[0][0].x, pos(0, L[0] - 1, T)[1] + 36);
      c.textAlign = 'end';
      c.fillText('task output', Math.min(N[L.length - 1][0].x + 40, w - 2), pos(L.length - 1, L[L.length - 1] - 1, T)[1] + 36);
      c.textAlign = 'start';

      for (const p of parts) {
        p.t += dt * p.s * 1.1;
        if (p.t >= 1) {
          p.l++; p.i = p.j; p.t = 0; N[p.l][p.i].hz = 1;
          if (p.bad && p.l === P) {
            const q = pos(P, p.i, T);
            lastBurst = {x: q[0], y: q[1], a: 0}; bursts.push(lastBurst); flash = 1; p.dead = 1;
          } else if (p.l === L.length - 1) p.dead = 1;
          else p.j = rnd(L[p.l + 1]);
        }
      }
      parts = parts.filter(p => !p.dead);
      c.lineCap = 'round';
      for (const p of parts) {
        const a = pos(p.l, p.i, T), q = pos(p.l + 1, p.j, T);
        const at = k => [a[0] + (q[0] - a[0]) * k, a[1] + (q[1] - a[1]) * k];
        const red = p.bad ? (p.l === 0 ? p.t * 0.35 : 0.35 + p.t * 0.65) : 0;
        const col = mix(W, R, red), s = at(Math.max(0, p.t - 0.2)), e = at(p.t);
        const g = c.createLinearGradient(s[0], s[1], e[0], e[1]);
        g.addColorStop(0, rgba(col, 0)); g.addColorStop(1, rgba(col, 0.95));
        c.strokeStyle = g; c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(s[0], s[1]); c.lineTo(e[0], e[1]); c.stroke();
        c.fillStyle = rgba(col); c.beginPath(); c.arc(e[0], e[1], p.bad ? 3.4 : 2.6, 0, 7); c.fill();
      }

      N.forEach((layer, l) => layer.forEach((n, i) => {
        n.hz = Math.max(0, n.hz - dt * 2);
        const q = pos(l, i, T);
        c.fillStyle = rgba(W, 0.4 + n.hz * 0.6);
        c.beginPath(); c.arc(q[0], q[1], 4.5 + n.hz * 3, 0, 7); c.fill();
        if (l === P) { c.strokeStyle = rgba(W, 0.7); c.lineWidth = 1.5; c.beginPath(); c.arc(q[0], q[1], 11, 0, 7); c.stroke(); }
      }));

      for (const k of bursts) {
        k.a += dt;
        c.strokeStyle = rgba(R, Math.max(0, 1 - k.a / 1.1)); c.lineWidth = 2.5;
        c.beginPath(); c.arc(k.x, k.y, 10 + k.a * 46, 0, 7); c.stroke();
      }
      bursts = bursts.filter(k => k.a < 1.1);
      if (lastBurst && lastBurst.a < 1.4) {
        c.globalAlpha = Math.max(0, Math.min(1, (1.4 - lastBurst.a) * 3));
        pill(c, 'off-task, blocked', Math.min(bx + 36, w - 132), lastBurst.y, b.signal, b.paper);
        c.globalAlpha = 1;
      }
    },
  };
}

export function Network() {
  const ref = useCanvas(scene);
  return <canvas ref={ref} className="art hero-art" aria-label="A neural network passes signals from input to output. A probe watches its middle layer and blocks off-task signals, which flash red." />;
}
