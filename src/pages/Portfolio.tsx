import { Layers } from 'lucide-react';
import { Page, Artwork, FilterCategory } from '../types';
import { PortfolioFilter } from '../components/PortfolioFilter';
import { ArtworkCard } from '../components/ArtworkCard';
import { StatementSection } from '../components/StatementSection';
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

          <PortfolioFilter
            activeFilter={activeFilter}
            onFilterChange={onFilterChange}
            totalCount={artworks.length}
          />

          <div className="work-grid" aria-live="polite">
            {currentSlice.map((item: Artwork, idx: number) => (
              <ArtworkCard
                key={item.id}
                item={item}
                index={idx}
                onClick={onOpenArtwork}
              />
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
