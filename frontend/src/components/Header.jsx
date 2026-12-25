import { useState } from 'react';
import { Link } from 'react-router-dom';
import LangToggle from './LangToggle';
import ThemeToggle from './ThemeToggle';
import SidePanel from './SidePanel';

export default function Header() {
  const [panelOpen, setPanelOpen] = useState(false);

  const openPanel = () => setPanelOpen(true);
  const closePanel = (restoreFocus) => {
    setPanelOpen(false);
    if (restoreFocus) {
      setTimeout(() => document.querySelector('.menu')?.focus(), 0);
    }
  };

  return (
    <>
      <header>
        <div className="wrap hd">
          <Link to="/" className="logo"><i>FJ</i>Firdaous Jebri</Link>
          <div className="hd-btns">
            <LangToggle />
            <ThemeToggle />
            <button
              className="menu"
              type="button"
              aria-label="Ouvrir le menu"
              aria-expanded={panelOpen}
              aria-controls="pn"
              onClick={openPanel}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16"/>
              </svg>
            </button>
          </div>
        </div>
      </header>
      <SidePanel isOpen={panelOpen} onClose={closePanel} />
    </>
  );
}
