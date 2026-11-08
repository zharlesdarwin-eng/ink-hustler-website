import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ArrowDown, ArrowUpRight, Plus, Minus, Download, 
  Instagram, MessageCircle 
} from 'lucide-react';
import artworksData from '../artworks.json';
import faqData from '../faq.json';
import { ParallaxSection } from './ParallaxSection';

interface Artwork {
  id: string;
  title: string;
  category: 'huid' | 'doek';
  detail: string;
  alt: string;
  thumb: string;
  original?: string;
}

export function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'over-mij' | 'portfolio' | 'faq' | 'contact'>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'huid' | 'doek' | 'alles'>('huid');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomActual, setIsZoomActual] = useState(false);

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

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          // Background images move slower down (parallax depth)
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

          // Foreground headings float subtly and fade for maximum depth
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
                src="/api/portfolio-images/artwork-04.webp" 
                alt="Realistisch kunstwerk van handen met een rozenkrans" 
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
              </div>
            </ParallaxSection>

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
                      <span className="work-open mono">Bekijk in kleur</span>
                    </button>
                    <div className="work-meta">
                      <strong>Portret · sleeve</strong>
                      <span className="mono">Eigen werk · huid</span>
                    </div>
                  </article>
                  <article className="work-card">
                    <button type="button" className="work-image" onClick={() => { setActiveFilter('alles'); setLightboxIndex(4); }}>
                      <img src="/api/portfolio-images/artwork-05.webp" alt="Werk op doek 05" />
                      <span className="work-open mono">Bekijk in kleur</span>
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
                    Bekijk het portfolio <ArrowUpRight size={18} />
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
                    <p>Eenmaal terug in Nederland had ik niets meer, behalve mijn droom: mijn eigen tattoo shop. Na bijna een jaar hard werken kan kon ik eindelijk zeggen dat die droom is uitgekomen en wel in een oude gevangenis. Dit keer met de mogelijkheid om zelf te beslissen de deur van de cel te openen of te sluiten.</p>
                  </div>
                </div>

                <div className="values-list">
                  <div className="value-row">
                    <span className="mono">01</span>
                    <h3>Het gesprek</h3>
                    <p>Wat moet het werk zeggen? En wat juist niet? Het antwoord bepaalt de eerste lijn.</p>
                  </div>
                  <div className="value-row">
                    <span className="mono">02</span>
                    <h3>De schets</h3>
                    <p>Een idee krijgt ruimte om te veranderen. Voor het op doek of huid terechtkomt.</p>
                  </div>
                  <div className="value-row">
                    <span className="mono">03</span>
                    <h3>Het werk</h3>
                    <p>Contrast, ritme en materiaal komen samen in een beeld dat nergens anders hoeft te passen.</p>
                  </div>
                </div>
              </div>
            </ParallaxSection>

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
            <section className="page-hero page-hero-with-image">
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

            <ParallaxSection className="section light-block" speed={0.04}>
              <div className="page-wrap">
                <div className="section-head">
                  <span className="eyebrow">De collectie</span>
                  <span className="mono">Op doek / op huid</span>
                </div>
                <div className="portfolio-controls" role="group" aria-label="Filter portfolio">
                  {(['huid', 'doek', 'alles'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-button ${activeFilter === cat ? 'active' : ''}`}
                      aria-pressed={activeFilter === cat}
                      onClick={() => setActiveFilter(cat)}
                    >
                      {cat === 'huid' ? 'Op huid' : cat === 'doek' ? 'Op doek' : 'Alles'}
                    </button>
                  ))}
                </div>

                <div className="work-grid" aria-live="polite">
                  {filteredArtworks.map((item: Artwork, idx: number) => (
                    <article key={item.id} className="work-card">
                      <button
                        type="button"
                        className="work-image"
                        onClick={() => setLightboxIndex(idx)}
                      >
                        <img src={item.thumb} alt={item.alt} loading="lazy" />
                        <span className="work-open mono">Bekijk in kleur</span>
                      </button>
                      <div className="work-meta">
                        <strong>{item.title}</strong>
                        <span className="mono">{item.detail}</span>
                      </div>
                    </article>
                  ))}
                </div>

                <p className="portfolio-note">{artworksData.length} beelden uit de eigen collectie: schilderijen, tekeningen en tattoos. Klik op een foto om deze op volledig scherm te bekijken.</p>
              </div>
            </ParallaxSection>

            <ParallaxSection className="statement dark-block" speed={0.07}>
              <div className="page-wrap">
                <span className="eyebrow">Een eigen idee</span>
                <h2 className="display anim-slide-right">JOUW VERHAAL.<br /><em>EEN NIEUWE LIJN.</em></h2>
                <div className="statement-foot">
                  <p>Op zoek naar een werk op doek of een tattoo? Vertel wat je voor ogen hebt.</p>
                  <a className="text-link" href="#/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>
                    Stel je vraag <ArrowUpRight size={18} />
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
                        {isOpen && (
                          <div className="faq-answer">
                            <p>{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </ParallaxSection>

            <ParallaxSection className="consent-download light-block" speed={0.06}>
              <div className="page-wrap">
                <div className="consent-panel">
                  <span className="eyebrow">Voor en na je afspraak · 3 PDF’s</span>
                  <h2 className="display anim-slide-left">FORMULIEREN.</h2>
                  <p>Hier vind je het toestemmingsformulier, de nazorginstructie en informatie over de risico’s. Bekijk of download de documenten om je goed voor te bereiden.</p>
                  <div className="client-documents">
                    <article className="client-document">
                      <div>
                        <span className="mono document-detail">PDF · LCHV · augustus 2022 · 4 pagina’s</span>
                        <h3>Toestemmingsformulier</h3>
                        <p>Lees de informatie en verklaringen vóór je afspraak. Het formulier bevat ruimte voor cliëntgegevens, inktregistratie en handtekeningen. Bespreek en onderteken het in de studio.</p>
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
                  <p>Een vraag of een tattoo-idee? Stuur een berichtje, dan bespreken we samen de mogelijkheden.</p>
                </div>
              </div>
            </section>

            <ParallaxSection className="section light-block" speed={0.05}>
              <div className="page-wrap contact-grid">
                <div className="contact-intro">
                  <span className="eyebrow">Wolvenplein · Utrecht</span>
                  <h2 className="display anim-slide-right">OP<br />AFSPRAAK.</h2>
                  <p>De studio is alleen op afspraak te bezoeken. Er zijn geen vaste openingstijden. In overleg zijn avonduren en weekenden ook een optie.</p>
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
                      <span className="mono">TikTok</span>
                      <span><a href="https://www.tiktok.com/@inkhustlertattoos" target="_blank" rel="noopener noreferrer">@inkhustlertattoos</a></span>
                    </div>
                  </div>
                </div>

                <div className="contact-actions">
                  <span className="eyebrow">Direct contact</span>
                  <h2 className="form-heading">VERTEL JE WENSEN.</h2>
                  <p>Stuur een berichtje met je idee, de plek op je lichaam en eventueel een voorbeeld. Wil je een bestaande tattoo aanpassen of coveren? Stuur dan ook een foto mee.</p>
                  <a href="https://wa.me/31631351642" target="_blank" rel="noopener noreferrer" className="button-solid">
                    Stuur WhatsApp naar 06-31351642 <ArrowUpRight size={19} />
                  </a>
                  <p className="contact-channel-note">Direct een afspraak of vraag? Stuur een WhatsApp-bericht of neem contact op via Instagram of TikTok.</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <a href="https://www.instagram.com/inkhustlertattoos/" target="_blank" rel="noopener noreferrer" className="text-link">
                      <Instagram size={19} /> Instagram: @Inkhustlertattoos <ArrowUpRight size={18} />
                    </a>
                    <a href="https://www.tiktok.com/@inkhustlertattoos" target="_blank" rel="noopener noreferrer" className="text-link">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47V10.4a8.27 8.27 0 0 0 5.77 2.29V9.24a4.85 4.85 0 0 1-.0-.05c0-.85.34-1.67.95-2.28.02-.02.04-.04.05-.06V6.69Z" />
                      </svg>
                      TikTok: @inkhustlertattoos <ArrowUpRight size={18} />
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
            <span>© 2026 Ink Hustler</span>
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

      {/* ACCESSIBLE LIGHTBOX MODAL */}
      {currentLightboxItem && (
        <div className="lightbox-backdrop" onClick={() => setLightboxIndex(null)}>
          <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-frame">
              <div className="lightbox-bar">
                <span className="mono">
                  {String((lightboxIndex ?? 0) + 1).padStart(2, '0')} / {String(filteredArtworks.length).padStart(2, '0')}
                </span>
                <div className="lightbox-actions">
                  <button type="button" onClick={() => setIsZoomActual(!isZoomActual)}>
                    {isZoomActual ? 'Passend' : 'Ware grootte'}
                  </button>
                  <button type="button" onClick={() => setLightboxIndex(null)}>
                    Sluit [Esc]
                  </button>
                </div>
              </div>

              <div className={`lightbox-stage ${isZoomActual ? 'actual' : ''}`}>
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
