import { MessageCircle, Instagram } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  navigate: (page: Page) => void;
}

export function Footer({ navigate }: FooterProps) {
  return (
    <footer className="footer">
      <div className="page-wrap">
        <div className="footer-top">
          <div>
            <div className="eyebrow">Utrecht · Wolvenplein</div>
            <a className="footer-logo" href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>
              <img className="studio-logo" src="/ink-hustler-logo.webp" alt="Ink Hustler Tattoos" width="512" height="512" loading="lazy" />
            </a>
            <p>Ink Hustler: gespecialiseerd in portretten en realistische tatoeages. Een artiest met een verleden, op een plek met een verleden.</p>
          </div>
          <div>
            <span className="mono">Verken</span>
            <div className="footer-links">
              <a href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Home</a>
              <a href="#/over-mij" onClick={(e) => { e.preventDefault(); navigate('over-mij'); }}>Mijn verhaal</a>
              <a href="#/portfolio" onClick={(e) => { e.preventDefault(); navigate('portfolio'); }}>Portfolio</a>
              <a href="#/faq" onClick={(e) => { e.preventDefault(); navigate('faq'); }}>FAQ</a>
              <a href="#/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>Contact</a>
            </div>
          </div>
          <div>
            <span className="mono">Adres &amp; contact</span>
            <div className="footer-links">
              <address className="footer-address">Wolvenplein 25<br />3512 CK Utrecht</address>
              <a href="tel:0631351642">Telefoon: 06 - 31 35 16 42</a>
              <span>KvK: 42166948</span>
              <a href="mailto:inkhustlertattoos@gmail.com">E-mail: inkhustlertattoos@gmail.com</a>
              <a className="footer-social" href="https://wa.me/31631351642" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={19} />
                <span>WhatsApp<br /><span className="footer-contact-note">06 - 31 35 16 42</span></span>
              </a>
              <a className="footer-social" href="https://www.instagram.com/inkhustlertattoos/" target="_blank" rel="noopener noreferrer">
                <Instagram size={19} />
                <span>Instagram<br /><span className="footer-contact-note">@Inkhustlertattoos</span></span>
              </a>
              <a className="footer-social" href="https://www.tiktok.com/@inkhustlertattoos" target="_blank" rel="noopener noreferrer">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47V10.4a8.27 8.27 0 0 0 5.77 2.29V9.24a4.85 4.85 0 0 1-.0-.05c0-.85.34-1.67.95-2.28.02-.02.04-.04.05-.06V6.69Z" />
                </svg>
                <span>TikTok<br /><span className="footer-contact-note">@inkhustlertattoos</span></span>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom mono">
          <span>© 2026 Ink Hustler · GGD Gecertificeerd Studio</span>
          <span>Op doek. Op huid. Op eigen voorwaarden.</span>
        </div>
      </div>
    </footer>
  );
}
