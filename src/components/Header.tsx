import { Menu, X } from 'lucide-react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  navigate: (page: Page, anchorId?: string) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export function Header({ currentPage, navigate, menuOpen, setMenuOpen }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="wordmark" href="/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>
          <img className="studio-logo" src="/ink-hustler-logo.svg" alt="Ink Hustler Tattoos" width="512" height="512" />
        </a>
        <button 
          className="menu-toggle" 
          type="button" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />} Menu
        </button>
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <a className={currentPage === 'home' ? 'active' : ''} href="/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Home</a>
          <a className={currentPage === 'over-mij' ? 'active' : ''} href="/over-mij" onClick={(e) => { e.preventDefault(); navigate('over-mij'); }}>Mijn verhaal</a>
          <a className={currentPage === 'portfolio' ? 'active' : ''} href="/portfolio" onClick={(e) => { e.preventDefault(); navigate('portfolio'); }}>Portfolio</a>
          <a className={currentPage === 'faq' ? 'active' : ''} href="/faq" onClick={(e) => { e.preventDefault(); navigate('faq'); }}>FAQ</a>
          <a className={currentPage === 'contact' ? 'active' : ''} href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>Contact</a>
          <a
            className="header-cta-btn"
            href="/contact#direct-contact"
            onClick={(e) => { e.preventDefault(); navigate('contact', 'direct-contact'); }}
          >
            Maak direct een afspraak!
          </a>
        </nav>
      </div>
    </header>
  );
}
