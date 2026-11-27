import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '../types';

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenIndex?: number | null;
}

export function FaqAccordion({ items, defaultOpenIndex = 0 }: FaqAccordionProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="faq-list">
      {items.map((faq, idx: number) => {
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
  );
}
