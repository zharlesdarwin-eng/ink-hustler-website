import { useState } from 'react';
import { ShieldCheck, MessageCircle, Instagram, ArrowUpRight, Copy, Check } from 'lucide-react';
import { Page } from '../types';
import { ParallaxSection } from '../components/ParallaxSection';
import { useHeroParallax } from '../hooks/useHeroParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ContactProps {
  navigate?: (page: Page) => void;
}

export function Contact({}: ContactProps) {
  const { imgRef, textRef } = useHeroParallax();
  useScrollReveal();

  // WhatsApp Intake Generator State
  const [intakeType, setIntakeType] = useState('Portret (Realistisch)');
  const [intakePlacement, setIntakePlacement] = useState('Onderarm');
  const [intakeDetails, setIntakeDetails] = useState('');
  const [copiedIntake, setCopiedIntake] = useState(false);

  const formattedIntakeMessage = `Hoi Ink Hustler! 👋

Ik wil graag een aanvraag doen:
- Stijl / Kunstvorm: ${intakeType}
- Plaatsing / Formaat: ${intakePlacement}${intakeDetails.trim() ? `\n- Toelichting: ${intakeDetails.trim()}` : ''}

Kunnen we samen kijken naar de mogelijkheden?`;

  return (
    <>
      <section className="page-hero page-hero-with-image">
        <img 
          ref={imgRef}
          className="page-hero-photo parallax-bg" 
          src="/api/portfolio-images/artwork-15.webp" 
          alt="Werk op doek 15 - Landschap met een zeilboot aan een kade" 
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

      <ParallaxSection className="section light-block" speed={0.05}>
        <div className="page-wrap contact-grid">
          <div className="contact-intro">
            <span className="eyebrow">Wolvenplein · Utrecht</span>
            <h2 className="display anim-slide-right">OP<br />AFSPRAAK.</h2>
            <p>De studio is alleen op afspraak te bezoeken. Er zijn geen vaste openingstijden. In overleg zijn avonduren en weekenden ook een optie.</p>
            
            {/* TRUST BADGE IN CONTACT */}
            <div className="trust-item" style={{ margin: '24px 0' }}>
              <ShieldCheck className="trust-icon" size={26} />
              <div className="trust-text">
                <strong>GGD Gecertificeerd Studio</strong>
                <span>Volgens officiële LCHV Hygiënenormen</span>
              </div>
            </div>

            <div className="contact-details">
              <div>
                <span className="mono">Adres</span>
                <address>Ink Hustler<br />Wolvenplein 25<br />3512 CK Utrecht</address>
              </div>
              <div>
                <span className="mono">Telefoon / WhatsApp</span>
                <span><a href="tel:0631351642">06 - 31 35 16 42</a></span>
              </div>
              <div>
                <span className="mono">E-mail</span>
                <span><a href="mailto:inkhustlertattoos@gmail.com">inkhustlertattoos@gmail.com</a></span>
              </div>
              <div>
                <span className="mono">KvK-nummer</span>
                <span>42166948</span>
              </div>
              <div>
                <span className="mono">Socials</span>
                <span>
                  <a href="https://www.instagram.com/inkhustlertattoos/" target="_blank" rel="noopener noreferrer">Instagram: @Inkhustlertattoos</a><br />
                  <a href="https://www.tiktok.com/@inkhustlertattoos" target="_blank" rel="noopener noreferrer">TikTok: @inkhustlertattoos</a>
                </span>
              </div>
            </div>
          </div>

          <div className="contact-actions">
            <span className="eyebrow">Direct contact generator</span>
            <h2 className="form-heading">STEL JE AANVRAAG SAMEN.</h2>
            <p>Selecteer je wensen en verstuur direct een professioneel geformatteerd WhatsApp-bericht naar Ink Hustler.</p>
            
            {/* INTERACTIVE WHATSAPP INTAKE GENERATOR */}
            <div className="intake-generator">
              <div className="intake-group">
                <label className="intake-label">1. Kies gewenste stijl / kunstvorm</label>
                <div className="intake-pills">
                  {['Portret (Realistisch)', 'Realisme / Black & Grey', 'Cover-up / Vernieuwing', 'Werk op doek (Schilderij)', 'Lettering / Anders'].map(type => (
                    <button
                      key={type}
                      type="button"
                      className={`intake-pill ${intakeType === type ? 'active' : ''}`}
                      onClick={() => setIntakeType(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="intake-group">
                <label className="intake-label">2. Plaatsing op het lichaam / Formaat</label>
                <div className="intake-pills">
                  {['Onderarm', 'Bovenarm / Sleeve', 'Borst / Ribben', 'Rug', 'Been / Kuit', 'Anders / Overleg'].map(place => (
                    <button
                      key={place}
                      type="button"
                      className={`intake-pill ${intakePlacement === place ? 'active' : ''}`}
                      onClick={() => setIntakePlacement(place)}
                    >
                      {place}
                    </button>
                  ))}
                </div>
              </div>

              <div className="intake-group">
                <label className="intake-label">3. Korte toelichting of eigen wensen (optioneel)</label>
                <textarea
                  className="intake-textarea"
                  placeholder="Bijv. zwart-wit portret van 15cm, referentiefoto aanwezig, of graag advies over compositie..."
                  value={intakeDetails}
                  onChange={(e) => setIntakeDetails(e.target.value)}
                />
              </div>

              <div className="intake-preview">
                <div className="intake-preview-title">
                  <span>Voorbeeld van jouw bericht</span>
                  <button
                    type="button"
                    className="text-link"
                    style={{ fontSize: '11px', gap: '4px' }}
                    onClick={() => {
                      navigator.clipboard.writeText(formattedIntakeMessage);
                      setCopiedIntake(true);
                      setTimeout(() => setCopiedIntake(false), 2000);
                    }}
                  >
                    {copiedIntake ? <Check size={13} /> : <Copy size={13} />}
                    {copiedIntake ? 'Gekopieerd!' : 'Kopieer tekst'}
                  </button>
                </div>
                <p className="intake-preview-text">{formattedIntakeMessage}</p>
              </div>

              <a
                href={`https://wa.me/31631351642?text=${encodeURIComponent(formattedIntakeMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="intake-btn-send"
              >
                <MessageCircle size={20} />
                <span>Verstuur aanvraag via WhatsApp</span>
              </a>
            </div>

            <p className="contact-channel-note" style={{ marginTop: '20px' }}>Geen WhatsApp? Neem rechtstreeks contact op via Instagram DM of e-mail:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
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
    </>
  );
}
