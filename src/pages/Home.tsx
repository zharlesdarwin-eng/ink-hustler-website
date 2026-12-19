import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { Page } from '../types';
import { ParallaxSection } from '../components/ParallaxSection';
import { TrustBar } from '../components/TrustBar';
import { ProcessRoadmap } from '../components/ProcessRoadmap';
import { StatementSection } from '../components/StatementSection';
import { useHeroParallax } from '../hooks/useHeroParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';
import artworksData from '../../artworks.json';

interface HomeProps {
  navigate: (page: Page) => void;
  onOpenArtwork: (index: number) => void;
}

export function Home({ navigate, onOpenArtwork }: HomeProps) {
  const { imgRef, textRef } = useHeroParallax(true);
  const [isMuted, setIsMuted] = useState(true);
  useScrollReveal();

  const toggleMute = () => {
    const video = imgRef.current as unknown as HTMLVideoElement | null;
    if (video) {
      video.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <>
      {/* 1. HERO (DARK) */}
      <section className="hero">
        <video
          ref={imgRef as unknown as React.RefObject<HTMLVideoElement>}
          className="hero-photo parallax-bg"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          poster="/api/portfolio-images/hero-home-26.webp"
          aria-label="Ink Hustler Tattoo Utrecht sfeerimpressie"
        >
          <source src="/video/hero-banner.mp4" type="video/mp4" />
        </video>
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
              <button
                type="button"
                className="circle-arrow"
                onClick={toggleMute}
                aria-label={isMuted ? 'Geluid aanzetten' : 'Geluid uitzetten'}
                title={isMuted ? 'Geluid aanzetten' : 'Geluid uitzetten'}
              >
                {isMuted ? <VolumeX size={18} strokeWidth={1.5} /> : <Volume2 size={18} strokeWidth={1.5} />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURE STORY & TRUST BAR (LIGHT) */}
      <ParallaxSection id="intro" className="feature-story light-block" speed={0.06}>
        <div className="feature-content">
          <span className="eyebrow">Een artiest met een verleden</span>
          <div>
            <h2 className="display anim-slide-right">Achter<br />de tralies</h2>
          </div>
          <p>Bij Ink Hustler kom je niet zomaar voor een tatoeage, maar voor een kunstwerk met een verhaal. ‘Na een lange gevangenisstraf in het buitenland, open ik nu zelf de deur van de cel.’</p>
          <a className="text-link" href="/over-mij" onClick={(e) => { e.preventDefault(); navigate('over-mij'); }}>
            Lees meer over mij <ArrowUpRight size={18} />
          </a>
          <h3 className="location-title">Unieke locatie.</h3>
          <p>Een artiest met een verleden, op een plek met een verleden. De tattoo shop zit gevestigd op het Wolvenplein, in een cel van de voormalige gevangenis uit 1856. Het gebouw is de oudste gevangenis van Nederland. In 2014 werd het gesloten, maar vanbinnen leven de verhalen verder.</p>

          {/* TRUST BADGES STRIP */}
          <TrustBar />
        </div>
      </ParallaxSection>

      {/* 3. PROCESS ROADMAP: VAN IDEE TOT INKT (DARK) */}
      <ProcessRoadmap />

      {/* 4. DOEK / HUID SHOWCASE (LIGHT) */}
      <ParallaxSection className="section light-block" speed={0.05}>
        <div className="page-wrap">
          <div className="section-head">
            <span className="eyebrow">Doek / Huid</span>
          </div>
          <div>
            <h2 className="display section-title anim-slide-left">REALISTISCHE KUNST,<br />ZOWEL OP DOEK ALS OP DE HUID</h2>
          </div>
          <div className="work-grid">
            <article className="work-card">
              <button type="button" className="work-image" onClick={() => onOpenArtwork(31)}>
                <img src="/api/portfolio-images/artwork-new-136.webp" alt="Realistisch Maria-portret op de bovenarm" />
              </button>
              <div className="work-meta">
                <strong>Portret · bovenarm</strong>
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
            <a className="text-link" href="/portfolio" onClick={(e) => { e.preventDefault(); navigate('portfolio'); }}>
              Bekijk het volledige portfolio ({artworksData.length} werken) <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </ParallaxSection>

      {/* 5. STATEMENT CALLOUT (DARK) */}
      <StatementSection
        eyebrow="Een eigen idee"
        title={<>JOUW VERHAAL.<br /><em>EEN NIEUWE LIJN.</em></>}
        description="Op zoek naar een werk op doek of een tattoo? Vertel wat je voor ogen hebt."
        ctaText="Stel je vraag direct"
        ctaTarget="contact"
        navigate={navigate}
        variant="dark"
      />
    </>
  );
}
