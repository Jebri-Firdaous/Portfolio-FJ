import { useEffect } from 'react';

export function useFluidCursor() {
  useEffect(() => {
    const fine = window.matchMedia('(hover:hover) and (pointer:fine)');
    const rm = window.matchMedia('(prefers-reduced-motion:reduce)');

    const cv = document.getElementById('fluid');
    if (!cv) return;

    const cx = cv.getContext('2d');
    const ring = document.getElementById('fcr');
    const dot = document.getElementById('fcd');

    if (!cx || !ring || !dot) return;

    let W, H, N = 34, T = [], run = false, on = false;
    let mx = 0, my = 0, fx = 0, fy = 0;

    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * d;
      cv.height = H * d;
      cx.setTransform(d, 0, 0, d, 0, 0);
    };

    size();
    window.addEventListener('resize', size);
    let drawId = 0;

    const V = [
      { w: 20, o: 0, f: 0, c: '137,62,68', l: '137,62,68', a: .75 },
      { w: 11, o: 13, f: 2.1, c: '220,148,136', l: '101,9,21', a: .6 },
      { w: 2.6, o: -12, f: 4.2, c: '244,217,207', l: '75,2,9', a: .9 }
    ];

    let prevT = 0;
    const draw = (t) => {
      // suivi basé sur le temps : même longueur et même vitesse sur tous les écrans
      const dt = prevT ? Math.min(t - prevT, 100) : 16.67;
      prevT = t;
      const k = 1 - Math.pow(1 - .46, dt / 16.67);
      let len = 0, i;
      T[0].x = fx;
      T[0].y = fy;

      for (i = 1; i < N; i++) {
        const p = T[i], q = T[i - 1];
        p.x += (q.x - p.x) * k;
        p.y += (q.y - p.y) * k;
        len += Math.hypot(q.x - p.x, q.y - p.y);
      }

      cx.clearRect(0, 0, W, H);

      if (len < 2) {
        run = false;
        prevT = 0;
        return;
      }

      const amp = Math.min(1, len / 220);
      const head = T[0], tail = T[N - 1];

      V.forEach(v => {
        const A = [], B = [];
        for (let i = 0; i < N; i++) {
          const u = i / (N - 1);
          const m = T[Math.max(0, i - 1)], n = T[Math.min(N - 1, i + 1)];
          const dx = n.x - m.x, dy = n.y - m.y;
          const d = Math.hypot(dx, dy) || 1;
          const nx = -dy / d, ny = dx / d;
          const off = Math.sin(u * 7 - t * .006 + v.f) * v.o * Math.sin(u * Math.PI) * amp;
          const w = v.w * amp * Math.sin(Math.PI * Math.min(1, u * .85 + .08)) * (1 - u * .55) * (.65 + .35 * Math.cos(u * 9 - t * .004 + v.f));
          const x = T[i].x + nx * off, y = T[i].y + ny * off;
          A.push([x + nx * w / 2, y + ny * w / 2]);
          B.push([x - nx * w / 2, y - ny * w / 2]);
        }

        const g = cx.createLinearGradient(head.x, head.y, tail.x, tail.y);
        const cc = document.documentElement.dataset.theme === 'light' ? v.l : v.c;
        g.addColorStop(0, `rgba(${cc},${v.a})`);
        g.addColorStop(1, `rgba(${cc},0)`);
        cx.fillStyle = g;
        cx.beginPath();
        cx.moveTo(A[0][0], A[0][1]);
        // courbes passant par les milieux : aucun angle visible
        const curve = (pts) => {
          for (let j = 1; j < pts.length - 1; j++) {
            cx.quadraticCurveTo(pts[j][0], pts[j][1], (pts[j][0] + pts[j + 1][0]) / 2, (pts[j][1] + pts[j + 1][1]) / 2);
          }
          cx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
        };
        curve(A);
        const back = B.slice().reverse();
        cx.lineTo(back[0][0], back[0][1]);
        curve(back);
        cx.closePath();
        cx.fill();
      });

      drawId = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (!run) {
        run = true;
        drawId = requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch' || !fine.matches) return;
      mx = fx = e.clientX;
      my = fy = e.clientY;
      dot.classList.remove('out');
      ring.classList.remove('out');
      document.documentElement.classList.add('fc-cursor', 'fc-on');
      dot.style.transform = ring.style.transform = `translate(${mx}px,${my}px)`;
      if (!on) {
        on = true;
        for (let i = 0; i < N; i++) T[i] = { x: fx, y: fy };
      }
      if (!rm.matches) kick();
      ring.classList.toggle('hot', !!(e.target.closest && e.target.closest('a,button,.tile,input,textarea,select,label')));
    };

    const handlePointerLeave = () => {
      dot.classList.add('out');
      ring.classList.add('out');
      document.documentElement.classList.remove('fc-cursor', 'fc-on');
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === 'touch' || !fine.matches || !document.documentElement.classList.contains('fc-on')) return;
      const g = document.createElement('div');
      g.className = 'fp';
      g.style.left = e.clientX + 'px';
      g.style.top = e.clientY + 'px';
      g.innerHTML = '<i></i>';
      document.body.appendChild(g);
      const i0 = g.firstChild;
      if (rm.matches) {
        i0.animate([{ opacity: .8 }, { opacity: 0 }], { duration: 500, fill: 'forwards' });
      } else {
        i0.animate([{ transform: 'scale(.6)', opacity: .9 }, { transform: 'scale(2.8)', opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' });
      }
      setTimeout(() => g.remove(), 700);
      if (on) ring.classList.add('down');
    };

    const handlePointerUp = () => {
      ring.classList.remove('down');
    };

    window.addEventListener('pointermove', handlePointerMove);
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('pointerup', handlePointerUp);

    return () => {
      document.documentElement.classList.remove('fc-cursor', 'fc-on');
      window.removeEventListener('resize', size);
      cancelAnimationFrame(drawId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);
}