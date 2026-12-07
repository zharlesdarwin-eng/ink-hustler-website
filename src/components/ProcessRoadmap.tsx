import { Sparkles, Layers, Clock, ShieldCheck } from 'lucide-react';

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
  icon?: 'sparkles' | 'layers' | 'clock' | 'shield';
}

interface ProcessRoadmapProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  steps?: ProcessStep[];
}

const defaultSteps: ProcessStep[] = [
  {
    num: '01 / CONSULT',
    title: 'Idee & Consultatie',
    desc: "Vrijblijvend overleg via WhatsApp of in de cel. We bespreken je stijl, referentiefoto's, formaat en plaatsing.",
    icon: 'sparkles'
  },
  {
    num: '02 / ONTWERP',
    title: 'Maatwerk Design',
    desc: 'Ink Hustler ontwerpt een unieke compositie op maat, afgestemd op de natuurlijke lijnen van jouw lichaam of op canvas.',
    icon: 'layers'
  },
  {
    num: '03 / DE SESSIE',
    title: 'In De Cel',
    desc: 'Getatoeëerd worden in een authentieke gevangeniscel uit 1856. Volledige focus, privacy en een unieke sfeer.',
    icon: 'clock'
  },
  {
    num: '04 / NAZORG',
    title: 'Genezing & Nazorg',
    desc: 'Heldere nazorginstructies (incl. officiële documentatie). Altijd direct bereikbaar bij vragen tijdens het herstel.',
    icon: 'shield'
  }
];

export function ProcessRoadmap({
  eyebrow = 'Het traject · Wolvenplein',
  title = 'VAN IDEE\nTOT INKT.',
  subtitle,
  steps = defaultSteps
}: ProcessRoadmapProps) {
  const getIcon = (type?: string) => {
    switch (type) {
      case 'sparkles': return <Sparkles size={16} />;
      case 'layers': return <Layers size={16} />;
      case 'clock': return <Clock size={16} />;
      case 'shield': return <ShieldCheck size={16} />;
      default: return <Sparkles size={16} />;
    }
  };

  return (
    <section className="process-section dark-block scroll-reveal">
      <div className="page-wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="display" style={{ whiteSpace: 'pre-line' }}>{title}</h2>
        {subtitle && (
          <p className="process-subtitle" style={{ maxWidth: '640px', marginTop: '16px', color: '#a3a199', fontSize: '16px', lineHeight: 1.65 }}>
            {subtitle}
          </p>
        )}
        <div className="process-grid">
          {steps.map((step, idx) => (
            <div key={idx} className="process-card">
              <div className="step-num">
                <span>{step.num}</span>
                {getIcon(step.icon)}
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
