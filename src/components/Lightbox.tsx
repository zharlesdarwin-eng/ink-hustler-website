import { useState, useEffect } from 'react';
import { ZoomIn, ZoomOut, MessageCircle, X } from 'lucide-react';
import { Artwork } from '../types';

interface LightboxProps {
  item: Artwork | null;
  index: number | null;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ item, index, total, onClose, onPrev, onNext }: LightboxProps) {
  const [isZoomActual, setIsZoomActual] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Reset zoom state when navigating between artworks
  useEffect(() => {
    setIsZoomActual(false);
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

          <div className="lightbox-foot">
            <button type="button" onClick={onPrev}>← Vorige</button>
            <div>
              <strong>{item.title}</strong>
              <span className="mono">{item.detail}</span>
            </div>
            <button type="button" onClick={onNext}>Volgende →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
