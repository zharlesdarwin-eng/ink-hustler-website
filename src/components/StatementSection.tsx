import { ArrowUpRight } from 'lucide-react';
import { ParallaxSection } from './ParallaxSection';
import { Page } from '../types';

interface StatementSectionProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  ctaText: string;
  ctaTarget?: Page;
  navigate?: (page: Page) => void;
  speed?: number;
  variant?: 'dark' | 'light';
}

export function StatementSection({
  eyebrow,
  title,
  description,
  ctaText,
  ctaTarget = 'contact',
  navigate,
  speed = 0.07,
  variant = 'dark'
}: StatementSectionProps) {
  return (
    <ParallaxSection className={`statement ${variant}-block`} speed={speed}>
      <div className="page-wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="display anim-slide-right">{title}</h2>
        <div className="statement-foot">
          <p>{description}</p>
          <a
            className="text-link"
            href={`#/${ctaTarget === 'home' ? '' : ctaTarget}`}
            onClick={(e) => {
              if (navigate) {
                e.preventDefault();
                navigate(ctaTarget);
              }
            }}
          >
            {ctaText} <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </ParallaxSection>
  );
}
