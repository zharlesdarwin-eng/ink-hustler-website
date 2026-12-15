import { Page, FaqItem } from '../types';
import { ParallaxSection } from '../components/ParallaxSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { ClientDocuments } from '../components/ClientDocuments';
import { StatementSection } from '../components/StatementSection';
import { useHeroParallax } from '../hooks/useHeroParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';
import faqData from '../../faq.json';

interface FaqProps {
  navigate: (page: Page) => void;
}

export function Faq({ navigate }: FaqProps) {
  const { imgRef, textRef } = useHeroParallax();
  useScrollReveal();

  return (
    <>
      {/* 1. HERO (DARK) */}
      <section className="page-hero page-hero-with-image">
        <img 
          ref={imgRef}
          className="page-hero-photo parallax-bg" 
          style={{ filter: 'grayscale(100%) contrast(1.05)' }}
          src="/api/portfolio-images/building-05.webp" 
          alt="Historische gevangenisvleugel Wolvenplein in Utrecht" 
        />
        <div className="page-hero-shade" aria-hidden="true"></div>
        <div className="page-wrap">
          <div ref={textRef} className="hero-parallax-content">
            <span className="eyebrow">Ink Hustler</span>
            <h1 className="display anim-slide-right">FAQ.</h1>
            <p>Bij vragen kun je altijd <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>contact opnemen</a>. Hieronder worden de meest gestelde vragen beantwoord.</p>
          </div>
        </div>
      </section>

      {/* 2. FAQ LIST (LIGHT) */}
      <ParallaxSection className="section light-block" speed={0.05}>
        <div className="page-wrap">
          <FaqAccordion items={faqData as FaqItem[]} />
        </div>
      </ParallaxSection>

      {/* 3. CLIENT DOCUMENTS (DARK) */}
      <ParallaxSection className="consent-download dark-block" speed={0.06}>
        <div className="page-wrap">
          <ClientDocuments />
        </div>
      </ParallaxSection>

      {/* 4. STATEMENT CALLOUT (LIGHT) */}
      <StatementSection
        eyebrow="Staat jouw vraag er niet tussen?"
        title={<>VRAAG HET<br /><em>GEWOON.</em></>}
        description="Een goed gesprek begint met nieuwsgierigheid."
        ctaText="Ga naar contact"
        ctaTarget="contact"
        navigate={navigate}
        variant="light"
      />
    </>
  );
}
