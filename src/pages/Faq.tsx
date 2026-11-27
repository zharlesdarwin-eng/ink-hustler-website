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
      <section className="page-hero page-hero-with-image">
        <img 
          ref={imgRef}
          className="page-hero-photo parallax-bg" 
          src="/api/portfolio-images/artwork-24-color.webp" 
          alt="Lettering · stadsgezicht" 
        />
        <div className="page-hero-shade" aria-hidden="true"></div>
        <div className="page-wrap">
          <div ref={textRef} className="hero-parallax-content">
            <span className="eyebrow">Ink Hustler</span>
            <h1 className="display anim-slide-right">FAQ.</h1>
            <p>Bij vragen kun je altijd <a href="#/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>contact opnemen</a>. Hieronder worden de meest gestelde vragen beantwoord.</p>
          </div>
        </div>
      </section>

      <ParallaxSection className="section light-block" speed={0.05}>
        <div className="page-wrap">
          <FaqAccordion items={faqData as FaqItem[]} />
        </div>
      </ParallaxSection>

      <ParallaxSection className="consent-download light-block" speed={0.06}>
        <div className="page-wrap">
          <ClientDocuments />
        </div>
      </ParallaxSection>

      <StatementSection
        eyebrow="Staat jouw vraag er niet tussen?"
        title={<>VRAAG HET<br /><em>GEWOON.</em></>}
        description="Een goed gesprek begint met nieuwsgierigheid."
        ctaText="Ga naar contact"
        ctaTarget="contact"
        navigate={navigate}
      />
    </>
  );
}
