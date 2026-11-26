import { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ArrowDown, ArrowUpRight, Plus, Minus, Download, 
  Instagram, MessageCircle, ZoomIn, ZoomOut, ShieldCheck, 
  Sparkles, Check, Copy, Clock, Layers 
} from 'lucide-react';
import artworksData from '../artworks.json';
import faqData from '../faq.json';
import { ParallaxSection } from './ParallaxSection';

interface Artwork {
  id: string;
  title: string;
  category: string;
  detail: string;
  alt: string;
  thumb: string;
  original?: string;
}

export function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'over-mij' | 'portfolio' | 'faq' | 'contact'>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'alles' | 'huid' | 'doek' | 'studio' | 'building' | 'drone'>('alles');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomActual, setIsZoomActual] = useState(false);
  const [visibleArtworksCount, setVisibleArtworksCount] = useState(24);

  // Touch swipe support for lightbox on mobile
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // WhatsApp Intake Generator State
  const [intakeType, setIntakeType] = useState('Portret (Realistisch)');
  const [intakePlacement, setIntakePlacement] = useState('Onderarm');
  const [intakeDetails, setIntakeDetails] = useState('');
  const [copiedIntake, setCopiedIntake] = useState(false);

  // Parallax refs for hero background images and text content
  const heroImgRef = useRef<HTMLImageElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const pageHeroImgRef = useRef<HTMLImageElement>(null);
  const pageHeroTextRef = useRef<HTMLDivElement>(null);
  const portfolioHeroImgRef = useRef<HTMLImageElement>(null);
  const portfolioHeroTextRef = useRef<HTMLDivElement>(null);
  const faqHeroImgRef = useRef<HTMLImageElement>(null);
  const faqHeroTextRef = useRef<HTMLDivElement>(null);
  const contactHeroImgRef = useRef<HTMLImageElement>(null);
  const contactHeroTextRef = useRef<HTMLDivElement>(null);

  // Scroll Parallax Effect
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          if (heroImgRef.current) {
            heroImgRef.current.style.transform = `translate3d(0, ${(scrollY * 0.35).toFixed(2)}px, 0) scale(1.08)`;
          }
          if (pageHeroImgRef.current) {
            pageHeroImgRef.current.style.transform = `translate3d(0, ${(scrollY * 0.32).toFixed(2)}px, 0)`;
          }
          if (portfolioHeroImgRef.current) {
            portfolioHeroImgRef.current.style.transform = `translate3d(0, ${(scrollY * 0.32).toFixed(2)}px, 0)`;
          }
          if (faqHeroImgRef.current) {
            faqHeroImgRef.current.style.transform = `translate3d(0, ${(scrollY * 0.32).toFixed(2)}px, 0)`;
          }
          if (contactHeroImgRef.current) {
            contactHeroImgRef.current.style.transform = `translate3d(0, ${(scrollY * 0.32).toFixed(2)}px, 0)`;
          }

          const textShift = (scrollY * -0.15).toFixed(2);
          const opacity = Math.max(0, 1 - scrollY / 600).toFixed(2);
          [heroTextRef, pageHeroTextRef, portfolioHeroTextRef, faqHeroTextRef, contactHeroTextRef].forEach(ref => {
            if (ref.current) {
              ref.current.style.transform = `translate3d(0, ${textShift}px, 0)`;
              ref.current.style.opacity = opacity;
            }
          });

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  // Sync route with simple hash
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (['over-mij', 'portfolio', 'faq', 'contact'].includes(hash)) {
        setCurrentPage(hash as any);
      } else {
        setCurrentPage('home');
      }
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigate = (page: 'home' | 'over-mij' | 'portfolio' | 'faq' | 'contact') => {
    window.location.hash = page === 'home' ? '' : `/${page}`;
    setMenuOpen(false);
  };

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // IntersectionObserver for Scroll Reveal Animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.08 }
    );

    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [currentPage, visibleArtworksCount, activeFilter]);

  // Keyboard controls for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') nextLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const filteredArtworks = artworksData
    .filter((item: any) => {
      if (activeFilter === 'alles') return true;
      return item.category === activeFilter;
    });

  const currentSlice = filteredArtworks.slice(0, visibleArtworksCount);
  const currentLightboxItem = lightboxIndex !== null ? filteredArtworks[lightboxIndex] : null;

  const nextLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredArtworks.length);
    setIsZoomActual(false);
  };

  const prevLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredArtworks.length) % filteredArtworks.length);
    setIsZoomActual(false);
  };

  const handleFilterChange = (cat: 'alles' | 'huid' | 'doek' | 'studio' | 'building' | 'drone') => {
    setActiveFilter(cat);
    setVisibleArtworksCount(24);
  };

  // WhatsApp Intake message formatting
  const formattedIntakeMessage = `Hoi Ink Hustler! 👋

Ik wil graag een aanvraag doen:
- Stijl / Kunstvorm: ${intakeType}
- Plaatsing / Formaat: ${intakePlacement}${intakeDetails.trim() ? `\n- Toelichting: ${intakeDetails.trim()}` : ''}

Kunnen we samen kijken naar de mogelijkheden?`;

  return (
    <div className="site-shell">
      <a href="#main" className="skip-link">Spring naar inhoud</a>

      {/* HEADER */}
      <header className="header">
        <div className="header-inner">
          <a className="wordmark" href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>
            <img className="studio-logo" src="/ink-hustler-logo.webp" alt="Ink Hustler Tattoos" width="512" height="512" />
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
            <a className={currentPage === 'home' ? 'active' : ''} href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Home</a>
            <a className={currentPage === 'over-mij' ? 'active' : ''} href="#/over-mij" onClick={(e) => { e.preventDefault(); navigate('over-mij'); }}>Mijn verhaal</a>
            <a className={currentPage === 'portfolio' ? 'active' : ''} href="#/portfolio" onClick={(e) => { e.preventDefault(); navigate('portfolio'); }}>Portfolio</a>
            <a className={currentPage === 'faq' ? 'active' : ''} href="#/faq" onClick={(e) => { e.preventDefault(); navigate('faq'); }}>FAQ</a>
            <a className={currentPage === 'contact' ? 'active' : ''} href="#/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>Contact</a>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main id="main">
        {/* HOME PAGE */}
        {currentPage === 'home' && (
          <>
            <section className="hero">
              <img 
                ref={heroImgRef}
                className="hero-photo parallax-bg" 
                src="/api/portfolio-images/hero-home-26.webp" 
                alt="Realistische tatoeage door Ink Hustler - Tattoo werk 26" 
              />
              <div className="hero-shade" aria-hidden="true"></div>
              <div ref={heroTextRef} className="hero-parallax-content">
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
                    <button type="button" className="work-image" onClick={() => { setActiveFilter('alles'); setLightboxIndex(31); }}>
                      <img src="/api/portfolio-images/artwork-32-color.webp" alt="Portret · sleeve" />
                    </button>
                    <div className="work-meta">
                      <strong>Portret · sleeve</strong>
                      <span className="mono">Eigen werk · huid</span>
                    </div>
                  </article>
                  <article className="work-card">
                    <button type="button" className="work-image" onClick={() => { setActiveFilter('alles'); setLightboxIndex(4); }}>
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
        )}

        {/* OVER MIJ PAGE */}
        {currentPage === 'over-mij' && (
          <>
            <section className="page-hero page-hero-with-image">
              <img 
                ref={pageHeroImgRef}
                className="page-hero-photo parallax-bg" 
                src="/api/portfolio-images/artwork-03.webp" 
                alt="Geschilderd portret" 
              />
              <div className="page-hero-shade" aria-hidden="true"></div>
              <div className="page-wrap">
                <div ref={pageHeroTextRef} className="hero-parallax-content">
                  <span className="eyebrow">Ink Hustler</span>
                  <h1 className="display anim-slide-right">MIJN VERHAAL.</h1>
                  <p>Hoe ik van bajesklant tattooshop-eigenaar ben geworden.</p>
                </div>
              </div>
            </section>

            <ParallaxSection className="section light-block" speed={0.06}>
              <div className="page-wrap">
                <div className="about-editorial">
                  <div>
                    <span className="eyebrow">Het verhaal</span>
                    <h2 className="display anim-slide-left">Van Tralies<br />naar Canvas</h2>
                  </div>
                  <div>
                    <p>Deze tattooshop is niet zomaar uit de lucht komen vallen, maar kent een lange voorgeschiedenis. Toen ik jong was en mijn middelbare school heb afgerond, ben ik naar het grafisch lyceum gegaan. Mijn hoofd erbij houden en dit afmaken is niet gelukt.</p>
                    <p>Mijn moeder overleed op jonge leeftijd. Ik ben naar Suriname verhuisd en ben hier een nieuw leven gestart. De kunst nam ik mee, maar dit keer naar een nieuwe plek: de kunstacademie. Hier ontdekte ik mijn talent voor realistisch tekenen en schilderen. Daar zou ik uiteindelijk mijn specialisatie van maken.</p>
                    <p>In de tussentijd begon ik met tatoeëren en kwam ik erachter dat ook dit een kunstvorm was die mij erg lag. Ik verhuisde naar Brazilië, begon hier met werken in een tattoo shop maar helaas kwam ik voor een lange periode in detentie terecht in Turkije. Ik ben doorgegaan met tatoeëren en schilderen en dit heeft mij door deze periode heen gesleept.</p>
                    <p>Eenmaal terug in Nederland had ik niets meer, behalve mijn droom: mijn eigen tattoo shop. Na bijna een jaar hard werken kon ik eindelijk zeggen dat die droom is uitgekomen en wel in een oude gevangenis. Dit keer met de mogelijkheid om zelf te beslissen de deur van de cel te openen of te sluiten.</p>

                    <div className="quote-banner scroll-reveal">
                      <p>“In de gevangenis leerde ik wat vrijheid en kunst werkelijk betekenen. Nu open ik zelf de celdeur voor mensen die een blijvend meesterwerk willen.”</p>
                      <cite>— Ink Hustler</cite>
                    </div>
                  </div>
                </div>
              </div>
            </ParallaxSection>

            {/* PROCESS ROADMAP ON OVER MIJ */}
            <section className="process-section scroll-reveal">
              <div className="page-wrap">
                <span className="eyebrow">Transparant &amp; Persoonlijk</span>
                <h2 className="display">HET VAKMANSCHAP.</h2>
                <div className="process-grid">
                  <div className="process-card">
                    <div className="step-num"><span>01</span><Sparkles size={16} /></div>
                    <h3>Consultatie</h3>
                    <p>Vrijblijvend contact om jouw visie helder te krijgen. Geen overhaaste beslissingen.</p>
                  </div>
                  <div className="process-card">
                    <div className="step-num"><span>02</span><Layers size={16} /></div>
                    <h3>Ontwerp op Maat</h3>
                    <p>Specialisatie in hyperrealisme, portretten en fijnzinnig werk op doek.</p>
                  </div>
                  <div className="process-card">
                    <div className="step-num"><span>03</span><Clock size={16} /></div>
                    <h3>Rust in de Cel</h3>
                    <p>Alle tijd en stilte in de voormalige gevangenis aan het Wolvenplein.</p>
                  </div>
                  <div className="process-card">
                    <div className="step-num"><span>04</span><ShieldCheck size={16} /></div>
                    <h3>Nazorg Garantie</h3>
                    <p>Begeleiding en nazorg tot je tattoo volledig en strak genezen is.</p>
                  </div>
                </div>
              </div>
            </section>

            <ParallaxSection className="statement dark-block" speed={0.07}>
              <div className="page-wrap">
                <span className="eyebrow">Een idee in gedachten?</span>
                <h2 className="display anim-slide-right">MAAK HET<br /><em>BESPREEKBAAR.</em></h2>
                <div className="statement-foot">
                  <p>Een eerste vraag is genoeg. De rest kan ontstaan in het gesprek.</p>
                  <a className="text-link" href="#/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>
                    Neem contact op <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </ParallaxSection>
          </>
        )}

        {/* PORTFOLIO PAGE */}
        {currentPage === 'portfolio' && (
          <>
            <section className="page-hero page-hero-with-image portfolio-page-hero">
              <img 
                ref={portfolioHeroImgRef}
                className="page-hero-photo parallax-bg" 
                src="/api/portfolio-images/artwork-12.webp" 
                alt="Werk op doek 12 - Portret van een man met tatoeages op zijn borst" 
              />
              <div className="page-hero-shade" aria-hidden="true"></div>
              <div className="page-wrap">
                <div ref={portfolioHeroTextRef} className="hero-parallax-content">
                  <span className="eyebrow">Ink Hustler</span>
                  <h1 className="display anim-slide-left">PORTFOLIO.</h1>
                  <p>Hier kun je een greep uit mijn tattoowerk vinden. Naast het tatoeëren, schilder ik ook. Mijn schilderijen kun je hier ook terugvinden.</p>
                </div>
              </div>
            </section>

            <section className="section light-block portfolio-section">
              <div className="page-wrap">
                <div className="section-head">
                  <span className="eyebrow">De collectie</span>
                  <span className="mono">{filteredArtworks.length} werken totaal</span>
                </div>
                <div className="portfolio-controls" role="group" aria-label="Filter portfolio">
                  {([
                    { key: 'alles', label: `Alles (${artworksData.length})` },
                    { key: 'huid', label: 'Tattoos (Huid)' },
                    { key: 'doek', label: 'Schilderijen (Doek)' },
                    { key: 'studio', label: 'Studio (In de cel)' },
                    { key: 'building', label: 'Gebouw (Wolvenplein)' },
                    { key: 'drone', label: 'Drone (Luchtbeelden)' }
                  ] as const).map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      className={`filter-button ${activeFilter === cat.key ? 'active' : ''}`}
                      aria-pressed={activeFilter === cat.key}
                      onClick={() => handleFilterChange(cat.key as any)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="work-grid" aria-live="polite">
                  {currentSlice.map((item: Artwork, idx: number) => (
                    <article key={item.id} className="work-card scroll-reveal">
                      <button
                        type="button"
                        className="work-image"
                        onClick={() => setLightboxIndex(idx)}
                      >
                        <img src={item.thumb} alt={item.alt} loading="lazy" />
                      </button>
                      <div className="work-meta">
                        <strong>{item.title}</strong>
                        <span className="mono">{item.detail}</span>
                      </div>
                    </article>
                  ))}
                </div>

                {/* LOAD MORE BATCHING FOR PERFORMANCE */}
                {visibleArtworksCount < filteredArtworks.length && (
                  <div className="portfolio-load-more scroll-reveal">
                    <button
                      type="button"
                      className="load-more-btn"
                      onClick={() => setVisibleArtworksCount(prev => prev + 24)}
                    >
                      <Layers size={18} />
                      <span>Toon meer werken ({filteredArtworks.length - visibleArtworksCount} resterend)</span>
                    </button>
                  </div>
                )}
              </div>
            </section>

            <ParallaxSection className="statement dark-block" speed={0.07}>
              <div className="page-wrap">
                <span className="eyebrow">Een eigen idee</span>
                <h2 className="display anim-slide-right">JOUW VERHAAL.<br /><em>EEN NIEUWE LIJN.</em></h2>
                <div className="statement-foot">
                  <p>Op zoek naar een werk op doek of een tattoo? Vertel wat je voor ogen hebt.</p>
                  <a className="text-link" href="#/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>
                    Stel je vraag direct <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </ParallaxSection>
          </>
        )}

        {/* FAQ PAGE */}
        {currentPage === 'faq' && (
          <>
            <section className="page-hero page-hero-with-image">
              <img 
                ref={faqHeroImgRef}
                className="page-hero-photo parallax-bg" 
                src="/api/portfolio-images/artwork-24-color.webp" 
                alt="Lettering · stadsgezicht" 
              />
              <div className="page-hero-shade" aria-hidden="true"></div>
              <div className="page-wrap">
                <div ref={faqHeroTextRef} className="hero-parallax-content">
                  <span className="eyebrow">Ink Hustler</span>
                  <h1 className="display anim-slide-right">FAQ.</h1>
                  <p>Bij vragen kun je altijd <a href="#/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>contact opnemen</a>. Hieronder worden de meest gestelde vragen beantwoord.</p>
                </div>
              </div>
            </section>

            <ParallaxSection className="section light-block" speed={0.05}>
              <div className="page-wrap">
                <div className="faq-list">
                  {faqData.map((faq: any, idx: number) => {
                    const isOpen = activeFaq === idx;
                    return (
                      <div key={idx} className="faq-item">
                        <h2>
                          <button
                            type="button"
                            className="faq-question"
                            aria-expanded={isOpen}
                            onClick={() => setActiveFaq(isOpen ? null : idx)}
                          >
                            <span className="mono">{faq.num}</span>
                            <span>{faq.question}</span>
                            {isOpen ? <Minus size={22} /> : <Plus size={22} />}
                          </button>
                        </h2>
                        <div className={`faq-answer-wrapper ${isOpen ? 'open' : ''}`}>
                          <div className="faq-answer-inner">
                            <div className="faq-answer">
                              <p>{faq.answer}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ParallaxSection>

            <ParallaxSection className="consent-download light-block" speed={0.06}>
              <div className="page-wrap">
                <div className="consent-content">
                  <span className="eyebrow">Documenten &amp; Nazorg</span>
                  <h2>OFFICIËLE FORMULIEREN.</h2>
                  <p>Bij Ink Hustler staat hygiëne en veiligheid voorop. Hieronder vind je de officiële nazorginstructies en het toestemmingsformulier.</p>
                  
                  <div className="client-documents-grid">
                    <article className="client-document">
                      <div>
                        <span className="mono document-detail">PDF · LCHV · 1 pagina</span>
                        <h3>Toestemmingsformulier</h3>
                        <p>Het officiële toestemmingsformulier voor tatoeages. Dit formulier vullen we samen in tijdens je afspraak in de cel op het Wolvenplein.</p>
                      </div>
                      <div className="document-actions">
                        <a className="button-solid" href="/downloads/toestemmingsformulier-tatoeage.pdf" download="Toestemmingsformulier-tatoeage.pdf">
                          Download PDF <Download size={19} />
                        </a>
                        <a className="consent-source" href="/downloads/toestemmingsformulier-tatoeage.pdf" target="_blank" rel="noopener noreferrer">
                          Bekijk PDF <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </article>

                    <article className="client-document">
                      <div>
                        <span className="mono document-detail">PDF · 1 pagina</span>
                        <h3>Nazorginstructie</h3>
                        <p>Praktische instructies voor het verzorgen van je nieuwe tatoeage tijdens het genezen. Lees deze goed door en volg ook de persoonlijke uitleg die je bij je afspraak krijgt.</p>
                      </div>
                      <div className="document-actions">
                        <a className="button-solid" href="/downloads/nazorginstructie-tatoeage.pdf" download="Nazorginstructie-tatoeage.pdf">
                          Download PDF <Download size={19} />
                        </a>
                        <a className="consent-source" href="/downloads/nazorginstructie-tatoeage.pdf" target="_blank" rel="noopener noreferrer">
                          Bekijk PDF <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </article>

                    <article className="client-document">
                      <div>
                        <span className="mono document-detail">PDF · LCHV · februari 2025 · 2 pagina’s</span>
                        <h3>Risico’s van tatoeages en PMU</h3>
                        <p>Informatie over mogelijke risico’s, hygiëne en omstandigheden waarbij je beter eerst een arts kunt raadplegen. Lees dit vóór je afspraak en bespreek eventuele vragen in de studio.</p>
                      </div>
                      <div className="document-actions">
                        <a className="button-solid" href="/downloads/risicos-tatoeages-en-pmu.pdf" download="Informatie-risicos-tatoeages-en-PMU.pdf">
                          Download PDF <Download size={19} />
                        </a>
                        <a className="consent-source" href="/downloads/risicos-tatoeages-en-pmu.pdf" target="_blank" rel="noopener noreferrer">
                          Bekijk PDF <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </article>
                  </div>
                  <p className="consent-notice">De website verzamelt geen ingevulde formulieren. Bespreek en onderteken het toestemmingsformulier in de studio. Bespreek persoonlijke of medische informatie vertrouwelijk met de tatoeëerder.</p>
                </div>
              </div>
            </ParallaxSection>

            <ParallaxSection className="statement dark-block" speed={0.07}>
              <div className="page-wrap">
                <span className="eyebrow">Staat jouw vraag er niet tussen?</span>
                <h2 className="display anim-slide-right">VRAAG HET<br /><em>GEWOON.</em></h2>
                <div className="statement-foot">
                  <p>Een goed gesprek begint met nieuwsgierigheid.</p>
                  <a className="text-link" href="#/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>
                    Ga naar contact <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </ParallaxSection>
          </>
        )}

        {/* CONTACT PAGE */}
        {currentPage === 'contact' && (
          <>
            <section className="page-hero page-hero-with-image">
              <img 
                ref={contactHeroImgRef}
                className="page-hero-photo parallax-bg" 
                src="/api/portfolio-images/artwork-15.webp" 
                alt="Werk op doek 15 - Landschap met een zeilboot aan een kade" 
              />
              <div className="page-hero-shade" aria-hidden="true"></div>
              <div className="page-wrap">
                <div ref={contactHeroTextRef} className="hero-parallax-content">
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
        )}
      </main>

      {/* FOOTER */}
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

      {/* WHATSAPP FLOAT BUTTON */}
      <a 
        className="whatsapp-float" 
        href="https://wa.me/31631351642" 
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="Direct WhatsApp sturen"
        title="Direct WhatsApp sturen: 06 - 31 35 16 42"
      >
        <MessageCircle size={28} />
      </a>

      {/* ACCESSIBLE LIGHTBOX MODAL WITH SWIPE & DIRECT INQUIRY */}
      {currentLightboxItem && (
        <div className="lightbox-backdrop" onClick={() => setLightboxIndex(null)}>
          <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-frame">
              <div className="lightbox-bar">
                <span className="mono">
                  {String((lightboxIndex ?? 0) + 1).padStart(2, '0')} / {String(filteredArtworks.length).padStart(2, '0')}
                </span>
                <div className="lightbox-actions">
                  <a
                    href={`https://wa.me/31631351642?text=${encodeURIComponent(`Hoi Ink Hustler! 👋 Ik zag "${currentLightboxItem.title}" (${currentLightboxItem.detail}) in je online portfolio en heb een vraag over een soortgelijk werk of ontwerp.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lightbox-inquire-btn"
                    title="Stel direct een vraag over dit specifieke werk"
                  >
                    <MessageCircle size={15} />
                    <span>Vraag over dit werk</span>
                  </a>
                  <button 
                    type="button" 
                    className="lightbox-zoom-btn"
                    onClick={() => setIsZoomActual(!isZoomActual)}
                    title={isZoomActual ? 'Verklein naar passend' : 'Vergroot naar ware grootte'}
                  >
                    {isZoomActual ? (
                      <>
                        <ZoomOut size={16} />
                        <span>Passend</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn size={16} />
                        <span>Ware grootte</span>
                      </>
                    )}
                  </button>
                  <button type="button" onClick={() => setLightboxIndex(null)}>
                    Sluit [Esc]
                  </button>
                </div>
              </div>

              <div 
                className={`lightbox-stage ${isZoomActual ? 'actual' : ''}`}
                onClick={() => setIsZoomActual(!isZoomActual)}
                title={isZoomActual ? 'Klik om te verkleinen' : 'Klik om te vergroten naar ware grootte'}
                onTouchStart={(e) => {
                  setTouchStartX(e.touches[0].clientX);
                }}
                onTouchEnd={(e) => {
                  if (touchStartX === null) return;
                  const diffX = touchStartX - e.changedTouches[0].clientX;
                  if (diffX > 45) nextLightbox();
                  else if (diffX < -45) prevLightbox();
                  setTouchStartX(null);
                }}
              >
                <img 
                  src={currentLightboxItem.original || currentLightboxItem.thumb} 
                  alt={currentLightboxItem.alt} 
                />
              </div>

              <div className="lightbox-foot">
                <button type="button" onClick={prevLightbox}>← Vorige</button>
                <div>
                  <strong>{currentLightboxItem.title}</strong>
                  <span className="mono">{currentLightboxItem.detail}</span>
                </div>
                <button type="button" onClick={nextLightbox}>Volgende →</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default App;
