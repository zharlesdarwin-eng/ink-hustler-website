import { ShieldCheck, Clock, Sparkles } from 'lucide-react';

interface TrustBarProps {
  className?: string;
  style?: React.CSSProperties;
}

export function TrustBar({ className = '', style }: TrustBarProps) {
  return (
    <div className={`trust-bar scroll-reveal ${className}`} style={style}>
      <div className="trust-item">
        <ShieldCheck className="trust-icon" size={24} />
        <div className="trust-text">
          <strong>GGD Gecertificeerd</strong>
          <span>Volgens officiële LCHV richtlijnen</span>
        </div>
      </div>
      <div className="trust-item">
        <Clock className="trust-icon" size={24} />
        <div className="trust-text">
          <strong>Privéstudio op afspraak</strong>
          <span>1-op-1 rust zonder inloop</span>
        </div>
      </div>
      <div className="trust-item">
        <Sparkles className="trust-icon" size={24} />
        <div className="trust-text">
          <strong>Wolvenplein Utrecht</strong>
          <span>In een historische cel uit 1856</span>
        </div>
      </div>
    </div>
  );
}
