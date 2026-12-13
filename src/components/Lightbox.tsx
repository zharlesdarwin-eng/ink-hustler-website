import { useState, useEffect, useRef } from 'react';
import { ZoomIn, ZoomOut, MessageCircle, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Artwork } from '../types';

interface LightboxProps {
  item: Artwork | null;
  items: Artwork[];
  index: number | null;
  total: number;
  onSelect: (index: number) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ item, items, index, total, onSelect, onClose, onPrev, onNext }: LightboxProps) {
  const [isZoomActual, setIsZoomActual] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);

  // Reset zoom state and center active thumbnail when navigating
  useEffect(() => {
    setIsZoomActual(false);
    if (activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [index]);

  // Keyboard navigation
  useEffect(() => {
    if (item === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onNext, onPrev]);

  if (!item || index === null) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-frame">
          <div className="lightbox-bar">
            <span className="mono">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div className="lightbox-actions">
              <a
                href={`https://wa.me/31631351642?text=${encodeURIComponent(`Hoi Ink Hustler! 👋 Ik zag "${item.title}" (${item.detail}) in je online portfolio en heb een vraag over een soortgelijk werk of ontwerp.`)}`}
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
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={onClose}
                aria-label="Sluit weergave"
                title="Sluiten (Esc)"
              >
                <X size={20} strokeWidth={2.2} />
              </button>
            </div>
          </div>

          <div className="lightbox-stage-wrap">
            {total > 1 && (
              <button
                type="button"
                className="lightbox-nav-arrow lightbox-nav-prev"
                onClick={(e) => { e.stopPropagation(); onPrev(); }}
                aria-label="Vorige foto"
                title="Vorige foto (←)"
              >
                <ChevronLeft size={28} strokeWidth={2} />
              </button>
            )}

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
                if (diffX > 45) onNext();
                else if (diffX < -45) onPrev();
                setTouchStartX(null);
              }}
            >
              <img 
                src={item.original || item.thumb} 
                alt={item.alt} 
              />
            </div>

            {total > 1 && (
              <button
                type="button"
                className="lightbox-nav-arrow lightbox-nav-next"
                onClick={(e) => { e.stopPropagation(); onNext(); }}
                aria-label="Volgende foto"
                title="Volgende foto (→)"
              >
                <ChevronRight size={28} strokeWidth={2} />
              </button>
            )}
          </div>

          {items.length > 1 && (
            <div className="lightbox-carousel-strip" role="listbox" aria-label="Foto's in deze categorie">
              {items.map((thumbItem, i) => (
                <button
                  key={thumbItem.id}
                  ref={i === index ? activeThumbRef : null}
                  type="button"
                  className={`lightbox-thumb ${i === index ? 'active' : ''}`}
                  onClick={() => onSelect(i)}
                  aria-label={`Ga naar foto ${i + 1} van ${total}`}
                  aria-selected={i === index}
                >
                  <img src={thumbItem.thumb} alt={thumbItem.alt} loading="lazy" />
                </button>
              ))}
            </div>
          )}

          <div className="lightbox-foot">
            <button type="button" onClick={onPrev}>← Vorige</button>
            <button type="button" onClick={onNext}>Volgende →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
