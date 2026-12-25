import { useEffect } from 'react';
import { useLang } from '../contexts/LanguageContext';

export function useHeroCentering() {
  const { lang } = useLang();

  useEffect(() => {
    const sc = document.getElementById('scp');
    if (!sc) return;
    const h1 = sc.querySelector('h1');
    const sl = sc.querySelector('.side.l');
    const mq = window.matchMedia('(max-width:860px)');
    if (!h1 || !sl) return;

    const ctr = () => {
      if (mq.matches) { sc.style.removeProperty('--y'); return; }
      const a = h1.getBoundingClientRect();
      const b = sl.getBoundingClientRect();
      const h = b.bottom - a.top;
      sc.style.setProperty('--y', Math.max(72, (sc.clientHeight - h) / 2) + 'px');
    };

    ctr();
    window.addEventListener('resize', ctr);
    window.addEventListener('load', ctr);
    document.fonts?.ready.then(ctr);

    return () => {
      window.removeEventListener('resize', ctr);
      window.removeEventListener('load', ctr);
    };
  }, [lang]);
}