import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import artworksData from '../artworks.json';
import { Page, FilterCategory, Artwork } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Portfolio } from './pages/Portfolio';
import { Faq } from './pages/Faq';
import { Contact } from './pages/Contact';

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('huid');
  const [visibleArtworksCount, setVisibleArtworksCount] = useState(24);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Sync route with URL hash
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (['over-mij', 'portfolio', 'faq', 'contact'].includes(hash)) {
        setCurrentPage(hash as Page);
      } else {
        setCurrentPage('home');
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigate = (page: Page) => {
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

  // Artworks filtering
  const allArtworks = artworksData as Artwork[];
  const filteredArtworks = allArtworks.filter((item) => {
    if (activeFilter === 'alles') return true;
    return item.category === activeFilter;
  });

  const handleFilterChange = (cat: FilterCategory) => {
    setActiveFilter(cat);
    setVisibleArtworksCount(24);
  };

  const handleLoadMore = () => {
    setVisibleArtworksCount((prev) => prev + 24);
  };

  // Lightbox handlers
  const currentLightboxItem = lightboxIndex !== null ? filteredArtworks[lightboxIndex] : null;

  const handleNextLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredArtworks.length);
  };

  const handlePrevLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredArtworks.length) % filteredArtworks.length);
  };

  const handleOpenArtwork = (index: number) => {
    setLightboxIndex(index);
  };

  return (
    <div className="site-shell">
      <a href="#main" className="skip-link">Spring naar inhoud</a>

      {/* HEADER */}
      <Header
        currentPage={currentPage}
        navigate={navigate}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      {/* MAIN CONTENT ROUTER */}
      <main id="main">
        {currentPage === 'home' && (
          <Home navigate={navigate} onOpenArtwork={handleOpenArtwork} />
        )}
        {currentPage === 'over-mij' && (
          <About navigate={navigate} />
        )}
        {currentPage === 'portfolio' && (
          <Portfolio
            navigate={navigate}
            onOpenArtwork={handleOpenArtwork}
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
            visibleArtworksCount={visibleArtworksCount}
            onLoadMore={handleLoadMore}
            artworks={allArtworks}
            filteredArtworks={filteredArtworks}
          />
        )}
        {currentPage === 'faq' && (
          <Faq navigate={navigate} />
        )}
        {currentPage === 'contact' && (
          <Contact navigate={navigate} />
        )}
      </main>

      {/* FOOTER */}
      <Footer navigate={navigate} />

      {/* FLOATING WHATSAPP BUTTON */}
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

      {/* ACCESSIBLE LIGHTBOX */}
      <Lightbox
        item={currentLightboxItem}
        index={lightboxIndex}
        total={filteredArtworks.length}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
      />
    </div>
  );
}

export default App;
