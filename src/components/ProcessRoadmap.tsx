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
    num: '01',
    title: 'Consultatie',
    desc: 'Vrijblijvend contact om jouw visie helder te krijgen. Geen overhaaste beslissingen.',
    icon: 'sparkles'
  },
  {
    num: '02',
    title: 'Ontwerp op Maat',
    desc: 'Samen maken we een uniek design, afgestemd op jouw wensen.',
    icon: 'layers'
  },
  {
    num: '03',
    title: 'Tattoo afspraak',
    desc: 'Je komt langs in de tattoo shop waar we de tijd nemen om de tatoeage te zetten.',
    icon: 'clock'
  },
  {
    num: '04',
    title: 'Nazorg Garantie',
    desc: 'Begeleiding en nazorg tot je tattoo volledig en strak genezen is.',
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
