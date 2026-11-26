import { ArrowDown, ArrowUpRight, ShieldCheck, Clock, Sparkles, Layers } from 'lucide-react';
import { Page } from '../types';
import { ParallaxSection } from '../components/ParallaxSection';
import { useHeroParallax } from '../hooks/useHeroParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';
import artworksData from '../../artworks.json';

interface HomeProps {
  navigate: (page: Page) => void;
  onOpenArtwork: (index: number) => void;
}

export function Home({ navigate, onOpenArtwork }: HomeProps) {
  const { imgRef, textRef } = useHeroParallax(true);
  useScrollReveal();

  return (
    <>
      <section className="hero">
        <img 
          ref={imgRef}
          className="hero-photo parallax-bg" 
          src="/api/portfolio-images/hero-home-26.webp" 
          alt="Realistische tatoeage door Ink Hustler - Tattoo werk 26" 
        />
        <div className="hero-shade" aria-hidden="true"></div>
        <div ref={textRef} className="hero-parallax-content">
          <div className="page-wrap hero-main">
            <h1 className="display anim-slide-left home-hero-title">INK HUSTLER.</h1>
            <p className="hero-subtext">Gespecialiseerd in portretten en realistische tatoeages in Utrecht</p>
            <div className="hero-bottom">
              <p>Een tatoeage in de bajes, van een voormalige bajesklant</p>
              <span className="mono hero-index">Scroll om te ontdekken</span>
              <a className="circle-arrow" href="#intro" aria-label="Scroll naar het verhaal">
                <ArrowDown size={20} strokeWidth={1.4} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ParallaxSection id="intro" className="feature-story dark-block" speed={0.06}>
        <div className="feature-content">
          <span className="eyebrow">Een artiest met een verleden</span>
          <div>
            <h2 className="display anim-slide-right">Achter<br />de tralies</h2>
          </div>
          <p>Bij Ink Hustler kom je niet zomaar voor een tatoeage, maar voor een kunstwerk met een verhaal. ‘Na een lange gevangenisstraf in het buitenland, open ik nu zelf de deur van de cel.’</p>
          <a className="text-link" href="#/over-mij" onClick={(e) => { e.preventDefault(); navigate('over-mij'); }}>
            Lees meer over mij <ArrowUpRight size={18} />
          </a>
          <h3 className="location-title">Unieke locatie.</h3>
          <p>Een artiest met een verleden, op een plek met een verleden. De tattoo shop zit gevestigd op het Wolvenplein, in een cel van de voormalige gevangenis uit 1856. Het gebouw is de oudste gevangenis van Nederland. In 2014 werd het gesloten, maar vanbinnen leven de verhalen verder.</p>

          {/* TRUST BADGES STRIP */}
          <div className="trust-bar scroll-reveal">
            <div className="trust-item">
              <ShieldCheck className="trust-icon" size={24} />
              <div className="trust-text">
                <strong>GGD Gecertificeerd</strong>
                <span>Volgens officiële LCHV richtlijnen</span>
              </div>
            </div>
            <div className="trust-item">
              <Clock className="trust-icon" size={24} />
              <div className="trust-text">
                <strong>Privéstudio op afspraak</strong>
                <span>1-op-1 rust zonder inloop</span>
              </div>
            </div>
            <div className="trust-item">
              <Sparkles className="trust-icon" size={24} />
              <div className="trust-text">
                <strong>Wolvenplein Utrecht</strong>
                <span>In een historische cel uit 1856</span>
              </div>
            </div>
          </div>
        </div>
      </ParallaxSection>

      {/* PROCESS ROADMAP: VAN IDEE TOT INKT */}
      <section className="process-section scroll-reveal">
        <div className="page-wrap">
          <span className="eyebrow">Het traject · Wolvenplein</span>
          <h2 className="display">VAN IDEE<br />TOT INKT.</h2>
          <div className="process-grid">
            <div className="process-card">
              <div className="step-num"><span>01 / CONSULT</span><Sparkles size={16} /></div>
              <h3>Idee &amp; Consultatie</h3>
              <p>Vrijblijvend overleg via WhatsApp of in de cel. We bespreken je stijl, referentiefoto's, formaat en plaatsing.</p>
            </div>
            <div className="process-card">
              <div className="step-num"><span>02 / ONTWERP</span><Layers size={16} /></div>
              <h3>Maatwerk Design</h3>
              <p>Ink Hustler ontwerpt een unieke compositie op maat, afgestemd op de natuurlijke lijnen van jouw lichaam of op canvas.</p>
            </div>
            <div className="process-card">
              <div className="step-num"><span>03 / DE SESSIE</span><Clock size={16} /></div>
              <h3>In De Cel</h3>
              <p>Getatoeëerd worden in een authentieke gevangeniscel uit 1856. Volledige focus, privacy en een unieke sfeer.</p>
            </div>
            <div className="process-card">
              <div className="step-num"><span>04 / NAZORG</span><ShieldCheck size={16} /></div>
              <h3>Genezing &amp; Nazorg</h3>
              <p>Heldere nazorginstructies (incl. officiële documentatie). Altijd direct bereikbaar bij vragen tijdens het herstel.</p>
            </div>
          </div>
        </div>
      </section>

      <ParallaxSection className="section light-block" speed={0.05}>
        <div className="page-wrap">
          <div className="section-head">
            <span className="eyebrow">Doek / Huid</span>
          </div>
          <div>
            <h2 className="display section-title anim-slide-left">TWEE OPPERVLAKKEN.<br />ÉÉN TAAL.</h2>
          </div>
          <div className="work-grid">
            <article className="work-card">
              <button type="button" className="work-image" onClick={() => onOpenArtwork(31)}>
                <img src="/api/portfolio-images/artwork-32-color.webp" alt="Portret · sleeve" />
              </button>
              <div className="work-meta">
                <strong>Portret · sleeve</strong>
                <span className="mono">Eigen werk · huid</span>
              </div>
            </article>
            <article className="work-card">
              <button type="button" className="work-image" onClick={() => onOpenArtwork(4)}>
                <img src="/api/portfolio-images/artwork-05.webp" alt="Werk op doek 05" />
              </button>
              <div className="work-meta">
                <strong>Werk op doek 05</strong>
                <span className="mono">Eigen werk · doek</span>
              </div>
            </article>
          </div>
          <p className="portfolio-note">Alle beelden zijn eigen werk van Ink Hustler: tattoos en schilderijen op doek. Klik op een foto voor een grote weergave.</p>
          <div className="home-portfolio-link">
            <a className="text-link" href="#/portfolio" onClick={(e) => { e.preventDefault(); navigate('portfolio'); }}>
              Bekijk het volledige portfolio ({artworksData.length} werken) <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </ParallaxSection>
    </>
  );
}
