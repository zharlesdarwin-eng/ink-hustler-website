export type Page = 'home' | 'over-mij' | 'portfolio' | 'faq' | 'contact';

export type FilterCategory = 'alles' | 'huid' | 'doek' | 'studio' | 'building' | 'drone';

export interface Artwork {
  id: string;
  title: string;
  category: string;
  detail: string;
  alt: string;
  thumb: string;
  original?: string;
}

export interface FaqItem {
  num: string;
  question: string;
  answer: string;
  links?: {
    text: string;
    href: string;
  }[];
}
