import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';
import { profile } from '../data/profile';

export default function SidePanel({ isOpen, onClose }) {
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const location = useLocation();
  const { t } = useLang();

  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('pn-open');
      setTimeout(() => closeBtnRef.current?.focus(), 60);
    } else {
      document.documentElement.classList.remove('pn-open');
    }
    return () => document.documentElement.classList.remove('pn-open');
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const handleEscape = (e) => {
        if (e.key === 'Escape') onClose(true);
      };
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  const handleOverlayClick = () => onClose(true);
  const handleCloseClick = () => onClose(true);
  const handleLinkClick = () => onClose(false);

  const navItems = [
    { to: '/', key: 'nav.home', hash: '' },
    { to: '/#apropos', key: 'nav.about', hash: 'apropos' },
    { to: '/#competences', key: 'nav.skills', hash: 'competences' },
    { to: '/projets', key: 'nav.projects', hash: '' },
    { to: '/parcours', key: 'nav.parcours', hash: '' },
    { to: '/contact', key: 'nav.contact', hash: '' },
  ];

  const isActive = (item) => {
    if (item.hash) {
      return location.hash === `#${item.hash}`;
    }
    return location.pathname === item.to;
  };

  return (
    <>
      <div className={`pn-ov ${isOpen ? '' : ''}`} onClick={handleOverlayClick} />
      <aside
        ref={panelRef}
        className={`pn ${isOpen ? '' : ''}`}
        id="pn"
        tabIndex={-1}
        aria-hidden={!isOpen}
        aria-label="Menu principal"
      >
        <button
          ref={closeBtnRef}
          className="pn-x"
          type="button"
          aria-label="Fermer le menu"
          onClick={handleCloseClick}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18"/>
          </svg>
        </button>
        <nav className="pn-nav" aria-label="Navigation principale">
          {navItems.map((item, i) => (
            <Link
              key={i}
              to={item.to}
              className={isActive(item) ? 'on' : ''}
              aria-current={isActive(item) ? 'page' : undefined}
              onClick={handleLinkClick}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>
        <div className="pn-foot">
          <span>{t('nav.foot')}</span>
          <a href={`mailto:${profile.contact.email}`}>{t('nav.footlink')}</a>
        </div>
      </aside>
    </>
  );
}
