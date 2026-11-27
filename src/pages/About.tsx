import { Page } from '../types';
import { ParallaxSection } from '../components/ParallaxSection';
import { ProcessRoadmap, ProcessStep } from '../components/ProcessRoadmap';
import { StatementSection } from '../components/StatementSection';
import { useHeroParallax } from '../hooks/useHeroParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AboutProps {
  navigate: (page: Page) => void;
}

const aboutSteps: ProcessStep[] = [
  {
    num: '01',
    title: 'Consultatie',
    desc: 'Vrijblijvend contact om jouw visie helder te krijgen. Geen overhaaste beslissingen.',
    icon: 'sparkles'
  },
  {
    num: '02',
    title: 'Ontwerp op Maat',
    desc: 'Specialisatie in hyperrealisme, portretten en fijnzinnig werk op doek.',
    icon: 'layers'
  },
  {
    num: '03',
    title: 'Rust in de Cel',
    desc: 'Alle tijd en stilte in de voormalige gevangenis aan het Wolvenplein.',
    icon: 'clock'
  },
  {
    num: '04',
    title: 'Nazorg Garantie',
    desc: 'Begeleiding en nazorg tot je tattoo volledig en strak genezen is.',
    icon: 'shield'
  }
];

export function About({ navigate }: AboutProps) {
  const { imgRef, textRef } = useHeroParallax();
  useScrollReveal();

  return (
    <>
      {/* 1. HERO (DARK) */}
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

      {/* 2. EDITORIAL STORY (LIGHT) */}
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

      {/* 3. PROCESS ROADMAP ON OVER MIJ (DARK) */}
      <ProcessRoadmap
        eyebrow="Transparant &amp; Persoonlijk"
        title="HET VAKMANSCHAP."
        steps={aboutSteps}
      />

      {/* 4. STATEMENT SECTION (LIGHT) */}
      <StatementSection
        eyebrow="Een idee in gedachten?"
        title={<>MAAK HET<br /><em>BESPREEKBAAR.</em></>}
        description="Een eerste vraag is genoeg. De rest kan ontstaan in het gesprek."
        ctaText="Neem contact op"
        ctaTarget="contact"
        navigate={navigate}
        variant="light"
      />
    </>
  );
}
