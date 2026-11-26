import { useEffect, useRef } from 'react';

export function useHeroParallax(isHome = false) {
  const imgRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          if (imgRef.current) {
            const speed = isHome ? 0.35 : 0.32;
            const scale = isHome ? ' scale(1.08)' : '';
            imgRef.current.style.transform = `translate3d(0, ${(scrollY * speed).toFixed(2)}px, 0)${scale}`;
          }
          if (textRef.current) {
            const textShift = (scrollY * -0.15).toFixed(2);
            const opacity = Math.max(0, 1 - scrollY / 600).toFixed(2);
            textRef.current.style.transform = `translate3d(0, ${textShift}px, 0)`;
            textRef.current.style.opacity = opacity;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  return { imgRef, textRef };
}
