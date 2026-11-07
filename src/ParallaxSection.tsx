import React, { useRef, useEffect, ReactNode, CSSProperties } from 'react';

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  speed?: number; // Parallax intensity: e.g. -0.15 for background, 0.08 for content
  style?: CSSProperties;
  role?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

export function ParallaxSection({
  children,
  className = '',
  id,
  speed = 0.08,
  style = {},
  ...rest
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (sectionRef.current && contentRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;

            // When section is in or near viewport
            if (rect.top < viewportHeight && rect.bottom > 0) {
              // Calculate offset relative to center of screen
              const centerOffset = (rect.top + rect.height / 2) - (viewportHeight / 2);
              const translateY = centerOffset * speed;
              contentRef.current.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [speed]);

  return (
    <section ref={sectionRef} id={id} className={`parallax-wrapper ${className}`} style={style} {...rest}>
      <div ref={contentRef} className="parallax-layer will-change-transform">
        {children}
      </div>
    </section>
  );
}
