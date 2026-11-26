import { ArrowUpRight, Sparkles, Layers, Clock, ShieldCheck } from 'lucide-react';
import { Page } from '../types';
import { ParallaxSection } from '../components/ParallaxSection';
import { useHeroParallax } from '../hooks/useHeroParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AboutProps {
  navigate: (page: Page) => void;
}

export function About({ navigate }: AboutProps) {
  const { imgRef, textRef } = useHeroParallax();
  useScrollReveal();

  return (
    <>
      <section className="page-hero page-hero-with-image">
        <img 
          ref={imgRef}
          className="page-hero-photo parallax-bg" 
          src="/api/portfolio-images/artwork-03.webp" 
          alt="Geschilderd portret" 
        />
        <div className="page-hero-shade" aria-hidden="true"></div>
        <div className="page-wrap">
          <div ref={textRef} className="hero-parallax-content">
            <span className="eyebrow">Ink Hustler</span>
            <h1 className="display anim-slide-right">MIJN VERHAAL.</h1>
            <p>Hoe ik van bajesklant tattooshop-eigenaar ben geworden.</p>
          </div>
        </div>
      </section>

      <ParallaxSection className="section light-block" speed={0.06}>
        <div className="page-wrap">
          <div className="about-editorial">
            <div>
              <span className="eyebrow">Het verhaal</span>
              <h2 className="display anim-slide-left">Van Tralies<br />naar Canvas</h2>
            </div>
            <div>
              <p>Deze tattooshop is niet zomaar uit de lucht komen vallen, maar kent een lange voorgeschiedenis. Toen ik jong was en mijn middelbare school heb afgerond, ben ik naar het grafisch lyceum gegaan. Mijn hoofd erbij houden en dit afmaken is niet gelukt.</p>
              <p>Mijn moeder overleed op jonge leeftijd. Ik ben naar Suriname verhuisd en ben hier een nieuw leven gestart. De kunst nam ik mee, maar dit keer naar een nieuwe plek: de kunstacademie. Hier ontdekte ik mijn talent voor realistisch tekenen en schilderen. Daar zou ik uiteindelijk mijn specialisatie van maken.</p>
              <p>In de tussentijd begon ik met tatoeëren en kwam ik erachter dat ook dit een kunstvorm was die mij erg lag. Ik verhuisde naar Brazilië, begon hier met werken in een tattoo shop maar helaas kwam ik voor een lange periode in detentie terecht in Turkije. Ik ben doorgegaan met tatoeëren en schilderen en dit heeft mij door deze periode heen gesleept.</p>
              <p>Eenmaal terug in Nederland had ik niets meer, behalve mijn droom: mijn eigen tattoo shop. Na bijna een jaar hard werken kon ik eindelijk zeggen dat die droom is uitgekomen en wel in een oude gevangenis. Dit keer met de mogelijkheid om zelf te beslissen de deur van de cel te openen of te sluiten.</p>

              <div className="quote-banner scroll-reveal">
                <p>“In de gevangenis leerde ik wat vrijheid en kunst werkelijk betekenen. Nu open ik zelf de celdeur voor mensen die een blijvend meesterwerk willen.”</p>
                <cite>— Ink Hustler</cite>
              </div>
            </div>
          </div>
        </div>
      </ParallaxSection>

      {/* PROCESS ROADMAP ON OVER MIJ */}
      <section className="process-section scroll-reveal">
        <div className="page-wrap">
          <span className="eyebrow">Transparant &amp; Persoonlijk</span>
          <h2 className="display">HET VAKMANSCHAP.</h2>
          <div className="process-grid">
            <div className="process-card">
              <div className="step-num"><span>01</span><Sparkles size={16} /></div>
              <h3>Consultatie</h3>
              <p>Vrijblijvend contact om jouw visie helder te krijgen. Geen overhaaste beslissingen.</p>
            </div>
            <div className="process-card">
              <div className="step-num"><span>02</span><Layers size={16} /></div>
              <h3>Ontwerp op Maat</h3>
              <p>Specialisatie in hyperrealisme, portretten en fijnzinnig werk op doek.</p>
            </div>
            <div className="process-card">
              <div className="step-num"><span>03</span><Clock size={16} /></div>
              <h3>Rust in de Cel</h3>
              <p>Alle tijd en stilte in de voormalige gevangenis aan het Wolvenplein.</p>
            </div>
            <div className="process-card">
              <div className="step-num"><span>04</span><ShieldCheck size={16} /></div>
              <h3>Nazorg Garantie</h3>
              <p>Begeleiding en nazorg tot je tattoo volledig en strak genezen is.</p>
            </div>
          </div>
        </div>
      </section>

      <ParallaxSection className="statement dark-block" speed={0.07}>
        <div className="page-wrap">
          <span className="eyebrow">Een idee in gedachten?</span>
          <h2 className="display anim-slide-right">MAAK HET<br /><em>BESPREEKBAAR.</em></h2>
          <div className="statement-foot">
            <p>Een eerste vraag is genoeg. De rest kan ontstaan in het gesprek.</p>
            <a className="text-link" href="#/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>
              Neem contact op <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </ParallaxSection>
    </>
  );
}
