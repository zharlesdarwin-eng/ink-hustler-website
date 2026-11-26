import { ArrowUpRight, Layers } from 'lucide-react';
import { Page, Artwork, FilterCategory } from '../types';
import { ParallaxSection } from '../components/ParallaxSection';
import { useHeroParallax } from '../hooks/useHeroParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface PortfolioProps {
  navigate: (page: Page) => void;
  onOpenArtwork: (index: number) => void;
  activeFilter: FilterCategory;
  onFilterChange: (cat: FilterCategory) => void;
  visibleArtworksCount: number;
  onLoadMore: () => void;
  artworks: Artwork[];
  filteredArtworks: Artwork[];
}

export function Portfolio({
  navigate,
  onOpenArtwork,
  activeFilter,
  onFilterChange,
  visibleArtworksCount,
  onLoadMore,
  artworks,
  filteredArtworks,
}: PortfolioProps) {
  const { imgRef, textRef } = useHeroParallax();
  useScrollReveal([activeFilter, visibleArtworksCount]);

  const currentSlice = filteredArtworks.slice(0, visibleArtworksCount);

  return (
    <>
      <section className="page-hero page-hero-with-image portfolio-page-hero">
        <img 
          ref={imgRef}
          className="page-hero-photo parallax-bg" 
          src="/api/portfolio-images/artwork-12.webp" 
          alt="Werk op doek 12 - Portret van een man met tatoeages op zijn borst" 
        />
        <div className="page-hero-shade" aria-hidden="true"></div>
        <div className="page-wrap">
          <div ref={textRef} className="hero-parallax-content">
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
              { key: 'huid', label: 'Tattoos (Huid)' },
              { key: 'doek', label: 'Schilderijen (Doek)' },
              { key: 'studio', label: 'Studio (In de cel)' },
              { key: 'building', label: 'Gebouw (Wolvenplein)' },
              { key: 'drone', label: 'Drone (Luchtbeelden)' },
              { key: 'alles', label: `Alles (${artworks.length})` }
            ] as const).map((cat) => (
              <button
                key={cat.key}
                type="button"
                className={`filter-button ${activeFilter === cat.key ? 'active' : ''}`}
                aria-pressed={activeFilter === cat.key}
                onClick={() => onFilterChange(cat.key as any)}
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
                  onClick={() => onOpenArtwork(idx)}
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
                onClick={onLoadMore}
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
  );
}
