import { useState } from 'react';
import { Plus, Minus, Download, ArrowUpRight } from 'lucide-react';
import { Page, FaqItem } from '../types';
import { ParallaxSection } from '../components/ParallaxSection';
import { useHeroParallax } from '../hooks/useHeroParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';
import faqData from '../../faq.json';

interface FaqProps {
  navigate: (page: Page) => void;
}

export function Faq({ navigate }: FaqProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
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
          <div className="faq-list">
            {(faqData as FaqItem[]).map((faq, idx: number) => {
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
                  <div className={`faq-answer-wrapper ${isOpen ? 'open' : ''}`}>
                    <div className="faq-answer-inner">
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ParallaxSection>

      <ParallaxSection className="consent-download light-block" speed={0.06}>
        <div className="page-wrap">
          <div className="consent-content">
            <span className="eyebrow">Documenten &amp; Nazorg</span>
            <h2>OFFICIËLE FORMULIEREN.</h2>
            <p>Bij Ink Hustler staat hygiëne en veiligheid voorop. Hieronder vind je de officiële nazorginstructies en het toestemmingsformulier.</p>
            
            <div className="client-documents-grid">
              <article className="client-document">
                <div>
                  <span className="mono document-detail">PDF · LCHV · 1 pagina</span>
                  <h3>Toestemmingsformulier</h3>
                  <p>Het officiële toestemmingsformulier voor tatoeages. Dit formulier vullen we samen in tijdens je afspraak in de cel op het Wolvenplein.</p>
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
  );
}
