import { useEffect } from 'react';

export function useWovenName() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;

    const h = document.querySelector('.scp h1');
    if (!h) return;

    const names = h.querySelectorAll('.n');
    if (names.length === 0) return;

    const c = document.createElement('canvas');
    const x = c.getContext('2d');
    if (!x) return;

    c.className = 'weave';
    c.setAttribute('aria-hidden', 'true');
    h.appendChild(c);

    let P = [], W, H, PAD = 90, mx = -1e4, my = -1e4, run = false, R = 70, step = 4;

    const build = () => {
      h.classList.remove('woven');
      const hr = h.getBoundingClientRect();
      const boxes = [].map.call(names, n => n.getBoundingClientRect());

      const l = Math.min.apply(0, boxes.map(b => b.left));
      const t = Math.min.apply(0, boxes.map(b => b.top));
      const r = Math.max.apply(0, boxes.map(b => b.right));
      const bt = Math.max.apply(0, boxes.map(b => b.bottom));

      W = Math.ceil(r - l) + PAD * 2;
      H = Math.ceil(bt - t) + PAD * 2;
      if (W <= PAD * 2) return;

      const d = Math.min(window.devicePixelRatio || 1, 2);
      const o = document.createElement('canvas');
      const q = o.getContext('2d', { willReadFrequently: true });

      o.width = W;
      o.height = H;

      [].forEach.call(names, (n, i) => {
        const cs = getComputedStyle(n);
        const fs = parseFloat(cs.fontSize);
        const b = boxes[i];

        q.font = cs.fontWeight + ' ' + fs + 'px ' + cs.fontFamily;
        if ('letterSpacing' in q) q.letterSpacing = fs * .015 + 'px';

        const txt = n.textContent.toUpperCase();
        const m = q.measureText(txt);
        const a = m.fontBoundingBoxAscent;
        const de = m.fontBoundingBoxDescent;

        const base = b.top - t + PAD + (b.height - (a + de)) / 2 + a;
        const X = b.left - l + PAD;

        q.fillStyle = q.strokeStyle = '#fff';
        q.lineWidth = fs * .05;
        q.lineJoin = 'round';
        q.fillText(txt, X, base);
        q.strokeText(txt, X, base);

        R = Math.max(30, fs * .75);
      });

      const px = q.getImageData(0, 0, W, H).data;
      P = [];

      for (let y = 1; y < H; y += step) {
        for (let u = 1; u < W; u += step) {
          if (px[(y * W + u) * 4 + 3] > 110) {
            P.push({ x: u, y: y, ox: u, oy: y, vx: 0, vy: 0 });
          }
        }
      }

      c.width = W * d;
      c.height = H * d;
      x.setTransform(d, 0, 0, d, 0, 0);

      c.style.width = W + 'px';
      c.style.height = H + 'px';
      c.style.left = (l - hr.left - PAD) + 'px';
      c.style.top = (t - hr.top - PAD) + 'px';

      h.classList.add('woven');
      kick();
    };

    let prev = 0;
    const COLD = ['#ffffff', '#f4d9cf', '#e9b3a6', '#dc9488'];
    const COLL = ['#4b0209', '#650915', '#893e44', '#b0554f'];

    const draw = (now) => {
      // plusieurs pas de calcul si l'écran affiche peu d'images par seconde
      const steps = prev ? Math.min(4, Math.max(1, Math.round((now - prev) / 16.67))) : 1;
      prev = now;
      const rc = c.getBoundingClientRect();
      const cx = mx - rc.left;
      const cy = my - rc.top;
      let moving = false;
      const G = [[], [], [], []];

      for (let i = 0; i < P.length; i++) {
        const p = P[i];
        for (let s = 0; s < steps; s++) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const d = Math.sqrt(dx * dx + dy * dy);

        if (d < R && d > .1) {
          const f = (1 - d / R) * (1 - d / R) * 8;
          const nx = dx / d;
          const ny = dy / d;
          p.vx += (nx - ny * .8) * f;
          p.vy += (ny + nx * .8) * f;
        }

        p.vx = (p.vx + (p.ox - p.x) * .18) * .68;
        p.vy = (p.vy + (p.oy - p.y) * .18) * .68;
        p.x += p.vx;
        p.y += p.vy;
        }

        const off = Math.abs(p.x - p.ox) + Math.abs(p.y - p.oy);

        if (off > .15 || Math.abs(p.vx) + Math.abs(p.vy) > .15) {
          moving = true;
        } else {
          p.x = p.ox;
          p.y = p.oy;
        }

        G[off < 2 ? 0 : off < 10 ? 1 : off < 24 ? 2 : 3].push(p);
      }

      x.clearRect(0, 0, W, H);

      const COL = document.documentElement.dataset.theme === 'light' ? COLL : COLD;
      for (let k = 0; k < 4; k++) {
        x.fillStyle = COL[k];
        for (let j = 0; j < G[k].length; j++) {
          const s = G[k][j];
          x.fillRect(s.x - 2.1, s.y - 1.6, 4.3, 3.2);
        }
      }

      if (moving) {
        rafId = requestAnimationFrame(draw);
      } else {
        run = false;
        prev = 0;
      }
    };

    const kick = () => {
      if (!run) {
        run = true;
        requestAnimationFrame(draw);
      }
    };

    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      // ne redessiner le nom que si la souris est près de lui
      if (run || !W) return;
      const r = c.getBoundingClientRect();
      const inner = PAD - R;
      if (mx > r.left + inner && mx < r.right - inner && my > r.top + inner && my < r.bottom - inner) kick();
    };

    const leave = () => {
      mx = my = -1e4;
      kick();
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', move);
    window.addEventListener('pointercancel', leave);
    document.documentElement.addEventListener('pointerleave', leave);

    const tb = document.getElementById('theme');
    if (tb) tb.addEventListener('click', kick);

    let tm;
    let rafId;
    const onResize = () => {
      clearTimeout(tm);
      tm = setTimeout(build, 150);
    };
    window.addEventListener('resize', onResize);

    const onPointerUp = (e) => { if (e.pointerType === 'touch') leave(); };
    window.addEventListener('pointerup', onPointerUp);

    const go = () => build();
    if (document.fonts) {
      document.fonts.load('700 100px "Cormorant Garamond"').then(() => document.fonts.ready).then(go, go);
    } else {
      go();
    }

    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', move);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', leave);
      document.documentElement.removeEventListener('pointerleave', leave);
      if (tb) tb.removeEventListener('click', kick);
      window.removeEventListener('resize', onResize);
      clearTimeout(tm);
      if (rafId) cancelAnimationFrame(rafId);
      c.remove();
      h.classList.remove('woven');
    };
  }, []);
}
