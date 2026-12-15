import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { Page } from '../types';
import { ParallaxSection } from '../components/ParallaxSection';
import { TrustBar } from '../components/TrustBar';
import { ContactDetails } from '../components/ContactDetails';
import { StatementSection } from '../components/StatementSection';
import { useHeroParallax } from '../hooks/useHeroParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ContactProps {
  navigate?: (page: Page) => void;
}

export function Contact({ navigate }: ContactProps) {
  const { imgRef, textRef } = useHeroParallax();
  useScrollReveal();

  return (
    <>
      {/* 1. HERO (DARK) */}
      <section className="page-hero page-hero-with-image">
        <img 
          ref={imgRef}
          className="page-hero-photo parallax-bg" 
          style={{ filter: 'grayscale(100%) contrast(1.05)' }}
          src="/api/portfolio-images/building-08.webp" 
          alt="Panoramisch aanzicht van het Wolvenplein complex aan de Singelgracht in Utrecht" 
        />
        <div className="page-hero-shade" aria-hidden="true"></div>
        <div className="page-wrap">
          <div ref={textRef} className="hero-parallax-content">
            <span className="eyebrow">Ink Hustler</span>
            <h1 className="display anim-slide-left">CONTACT.</h1>
            <p>Een vraag of een tattoo-idee? Stel je aanvraag hieronder samen voor direct en snel contact via WhatsApp.</p>
          </div>
        </div>
      </section>

      {/* 2. CONTACT DETAILS & INTAKE GENERATOR (LIGHT) */}
      <ParallaxSection id="direct-contact" className="section light-block" speed={0.05}>
        <div className="page-wrap contact-grid">
          <div className="contact-intro">
            <span className="eyebrow">Wolvenplein · Utrecht</span>
            <h2 className="display anim-slide-right">OP<br />AFSPRAAK.</h2>
            <p>De studio is alleen op afspraak te bezoeken. Er zijn geen vaste openingstijden. In overleg zijn avonduren en weekenden ook een optie.</p>
            
            {/* TRUST BAR IN CONTACT */}
            <TrustBar style={{ margin: '24px 0' }} />

            <ContactDetails />
          </div>

          <div className="contact-actions">
            <span className="eyebrow">Direct contact</span>
            <h2 className="form-heading">NEEM CONTACT OP.</h2>
            <p className="contact-channel-note">Neem rechtstreeks contact op via WhatsApp, Instagram DM of e-mail:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="https://wa.me/31631351642" target="_blank" rel="noopener noreferrer" className="text-link">
                <MessageCircle size={19} /> WhatsApp: 06 - 31 35 16 42 <ArrowUpRight size={18} />
              </a>
              <a href="https://www.instagram.com/inkhustlertattoos/" target="_blank" rel="noopener noreferrer" className="text-link">
                <Instagram size={19} /> Instagram DM: @Inkhustlertattoos <ArrowUpRight size={18} />
              </a>
              <a href="mailto:inkhustlertattoos@gmail.com" className="text-link">
                E-mail: inkhustlertattoos@gmail.com <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </ParallaxSection>

      {/* 3. STATEMENT CALLOUT (DARK) */}
      <StatementSection
        eyebrow="Bezoek de cel"
        title={<>ERVAAR HET<br /><em>WOLVENPLEIN.</em></>}
        description="Getatoeëerd worden in een authentieke gevangeniscel uit 1856. Volledige focus, privacy en rust."
        ctaText="Bekijk het portfolio"
        ctaTarget="portfolio"
        navigate={navigate}
        variant="dark"
      />
    </>
  );
}
