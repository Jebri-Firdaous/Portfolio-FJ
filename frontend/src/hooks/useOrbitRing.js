import { useEffect } from 'react';
import { techIcons, techIconNames, techMono } from '../data/techIcons';

export function useOrbitRing() {
  useEffect(() => {
    const spin = document.getElementById('spin');
    const spin2 = document.getElementById('spin2');
    const field = document.getElementById('field');
    const mq = window.matchMedia('(max-width:860px)');

    if (!spin || !spin2 || !field) return;

    const fill = (el, q) => {
      let h = '';
      el.style.setProperty('--st', (q.length ? 360 / q.length : 0) + 'deg');
      q.forEach((nm, i) => {
        const n = ('0' + (techIconNames.indexOf(nm) + 1)).slice(-2);
        const icon = techIcons[nm] || `<span class="mono">${techMono[nm] || ''}</span>`;
        const c = `<em>FIG. ${n}</em><i class="dt"></i>${icon}<b>${nm}</b><u>T/${n}</u><span class="sz"></span>`;
        h += `<div class="tile" style="--i:${i}"><div class="fl"><div class="tb">${c}</div><div class="tb b">${c}</div></div></div>`;
      });
      el.innerHTML = h;
    };

    const build = () => {
      const a = techIconNames;
      const b = [];
      field.style.setProperty('--ch', (2 * Math.sin(Math.PI / a.length)).toFixed(4));
      fill(spin, a);
      fill(spin2, b);
    };

    build();
    mq.addEventListener('change', build);

    const handleMouseOver = (e) => {
      const t = e.target.closest('.tile');
      if (!t) return;
      const w = Math.round(t.offsetWidth);
      t.querySelectorAll('.sz').forEach(x => { x.textContent = w + ' × ' + w; });
    };

    spin2.addEventListener('mouseover', handleMouseOver);
    spin.addEventListener('mouseover', handleMouseOver);

    // la molette au-dessus de l'orbite change son sens et l'accélère
    let dir = 1, rate = 1, target = 1, raf = 0;

    const step = () => {
      rate += (target - rate) * .08;
      target += (dir - target) * .05;
      if (Math.abs(rate - dir) < .02 && Math.abs(target - dir) < .02) rate = target = dir;
      [spin, spin2].forEach(el => el.getAnimations().forEach(anim => {
        // en sens inverse, une animation s'arrête à 0 : on avance de tours complets (même position visuelle)
        const turn = anim.effect.getTiming().duration;
        if (rate < 0 && anim.currentTime < turn) anim.currentTime += turn * 100;
        anim.playbackRate = rate;
      }));
      raf = rate === dir && target === dir ? 0 : requestAnimationFrame(step);
      if (!raf) spin.classList.remove('wheeling');
    };

    const overOrbit = (x, y) => {
      const r = [...spin.children].map(t => t.getBoundingClientRect());
      return x >= Math.min(...r.map(b => b.left)) && x <= Math.max(...r.map(b => b.right))
        && y >= Math.min(...r.map(b => b.top)) && y <= Math.max(...r.map(b => b.bottom));
    };

    const handleWheel = (e) => {
      // Ctrl + molette reste réservé au zoom ; menu et header ne sont pas concernés
      if (e.ctrlKey || !e.deltaY || !e.target.closest?.('.scp') || !overOrbit(e.clientX, e.clientY)) return;
      e.preventDefault();
      dir = e.deltaY > 0 ? 1 : -1;
      target = dir * Math.min(10, 2 + Math.abs(e.deltaY) * .04);
      spin.classList.add('wheeling');
      if (!raf) raf = requestAnimationFrame(step);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      cancelAnimationFrame(raf);
      mq.removeEventListener('change', build);
      spin2.removeEventListener('mouseover', handleMouseOver);
      spin.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);
}
