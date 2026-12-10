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
          src="/api/portfolio-images/hero-home-26.webp" 
          alt="Realistische tatoeage door Ink Hustler - Tattoo werk 26" 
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

      {/* 2. EDITORIAL STORY (LIGHT) - BALANCED 2-COLUMN LAYOUT */}
      <ParallaxSection className="section light-block" speed={0.06}>
        <div className="page-wrap">
          <div className="about-editorial">
            
            {/* LEFT COLUMN: Headings, Quote & Atmospheric Studio Photo */}
            <div className="story-left">
              <div>
                <span className="eyebrow">Het verhaal</span>
                <h2 className="display anim-slide-left">Van Tralies<br />naar Canvas</h2>
              </div>

              <div className="quote-banner scroll-reveal" style={{ margin: '0' }}>
                <p>“In de gevangenis leerde ik wat vrijheid en kunst werkelijk betekenen. Nu open ik zelf de celdeur voor mensen die een blijvend meesterwerk willen.”</p>
                <cite>— Ink Hustler</cite>
              </div>

              <div className="story-cell-preview scroll-reveal">
                <img 
                  src="/api/portfolio-images/studio-01.webp" 
                  alt="Tattoostudio in de historische gevangeniscel op het Wolvenplein" 
                  loading="lazy" 
                />
                <div className="story-cell-caption">
                  <span>Cel 25 · Wolvenplein Utrecht</span>
                  <span className="mono">Anno 1856</span>
                </div>
              </div>

              <div className="story-highlights scroll-reveal">
                <div className="story-highlight-pill">
                  <span>Locatie</span>
                  <strong>Wolvenplein</strong>
                </div>
                <div className="story-highlight-pill">
                  <span>Specialisatie</span>
                  <strong>Hyperrealisme</strong>
                </div>
                <div className="story-highlight-pill">
                  <span>Atelier</span>
                  <strong>Huid &amp; Doek</strong>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Chronological Narrative Chapters */}
            <div className="story-chapters">
              <article className="story-chapter scroll-reveal">
                <div className="story-chapter-tag">
                  <span className="mono">01 / De Oorsprong</span>
                  <span>·</span>
                  <span>Grafisch Lyceum</span>
                </div>
                <h3>Geen rechte lijn</h3>
                <p>Deze tattooshop is niet zomaar uit de lucht komen vallen, maar kent een lange voorgeschiedenis. Toen ik jong was en mijn middelbare school had afgerond, ben ik naar het grafisch lyceum gegaan. Mijn hoofd erbij houden en dit afmaken lukte toen nog niet.</p>
              </article>

              <article className="story-chapter scroll-reveal">
                <div className="story-chapter-tag">
                  <span className="mono">02 / De Ontdekking</span>
                  <span>·</span>
                  <span>Suriname &amp; Academie</span>
                </div>
                <h3>Liefde voor het realisme</h3>
                <p>Mijn moeder overleed op jonge leeftijd. Ik ben naar Suriname verhuisd en ben hier een nieuw leven gestart. De kunst nam ik mee, maar dit keer naar een nieuwe plek: de kunstacademie. Hier ontdekte ik mijn talent voor realistisch tekenen en schilderen. Daar zou ik uiteindelijk mijn levenslange specialisatie van maken.</p>
              </article>

              <article className="story-chapter scroll-reveal">
                <div className="story-chapter-tag">
                  <span className="mono">03 / De Beproeving</span>
                  <span>·</span>
                  <span>Brazilië naar Turkije</span>
                </div>
                <h3>Overleven door inkt</h3>
                <p>In de tussentijd begon ik met tatoeëren en kwam ik erachter dat ook dit een kunstvorm was die mij erg lag. Ik verhuisde naar Brazilië, begon hier met werken in een tattoo shop maar helaas kwam ik voor een lange periode in detentie terecht in Turkije. Ik ben dag in dag uit doorgegaan met tatoeëren en schilderen; dit heeft mij door deze zware periode heen gesleept.</p>
              </article>

              <article className="story-chapter scroll-reveal">
                <div className="story-chapter-tag">
                  <span className="mono">04 / De Vrijheid</span>
                  <span>·</span>
                  <span>Wolvenplein Utrecht</span>
                </div>
                <h3>De eigen celdeur</h3>
                <p>Eenmaal terug in Nederland had ik niets meer, behalve mijn droom: mijn eigen tattoo shop. Na bijna een jaar hard werken kon ik eindelijk zeggen dat die droom is uitgekomen — en wel in een oude gevangenis. Dit keer met de vrijheid om zélf te beslissen wanneer ik de deur van de cel open of sluit.</p>
              </article>
            </div>

          </div>
        </div>
      </ParallaxSection>

      {/* 3. PROCESS ROADMAP ON OVER MIJ (DARK) */}
      <ProcessRoadmap
        eyebrow="Werkwijze &amp; Werkproces · Cel 25"
        title="VAN EERSTE IDEE TOT GENEZEN KUNSTWERK."
        subtitle="Hoe een tatoeage of kunstwerk bij Ink Hustler tot stand komt — stap voor stap, met rust en volledige aandacht in de voormalige gevangenis."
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
