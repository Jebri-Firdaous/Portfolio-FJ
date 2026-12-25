import { useEffect, useRef } from 'react';

export default function Dock() {
  const linksRef = useRef([]);

  useEffect(() => {
    const links = linksRef.current;
    const ids = ['scp', 'apropos', 'competences', 'projets', 'parcours', 'contact'];

    const setActive = (id) => {
      const href = id === 'scp' ? '#accueil' : `#${id}`;
      links.forEach(a => {
        if (a) a.classList.toggle('on', a.getAttribute('href') === href);
      });
    };

    let current = null;
    const spy = () => {
      const y = window.innerHeight * 0.45;
      let best = 'scp';
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= y) best = id;
      });
      if (best !== current) {
        current = best;
        setActive(best);
      }
    };

    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    spy();

    return () => {
      window.removeEventListener('scroll', spy);
      window.removeEventListener('resize', spy);
    };
  }, []);

  const navItems = [
    { href: '#accueil', label: 'Accueil', svg: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>' },
    { href: '#apropos', label: 'À propos', svg: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>' },
    { href: '#competences', label: 'Compétences', svg: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>' },
    { href: '#projets', label: 'Projets', svg: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>' },
    { href: '#parcours', label: 'Parcours', svg: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>' },
    { href: '#contact', label: 'Contact', svg: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>' },
  ];

  return (
    <nav className="dock" id="dock" aria-label="Sections de la page">
      {navItems.map((item, i) => (
        <a
          key={i}
          ref={el => linksRef.current[i] = el}
          href={item.href}
          data-l={item.label}
          aria-label={item.label}
          className={i === 0 ? 'on' : ''}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: item.svg }} />
        </a>
      ))}
      <i></i>
    </nav>
  );
}
