const fs = require('fs');

const faqs = [
  {
    num: "01",
    question: "Hoe maak ik een afspraak?",
    answer: "Stuur een appje of een DM op Instagram met je wensen. Dan plannen we samen een afspraak. Je vindt de contactmogelijkheden op de contactpagina.",
    links: [
      { text: "DM op Instagram", href: "https://www.instagram.com/inkhustlertattoos/" },
      { text: "contactpagina", href: "/contact" }
    ]
  },
  {
    num: "02",
    question: "Kan ik zonder afspraak langskomen?",
    answer: "Nee, dit is helaas niet mogelijk. Tatoeages worden altijd gezet op afspraak."
  },
  {
    num: "03",
    question: "Mag ik iemand meenemen naar de afspraak?",
    answer: "Bespreek dit vooraf bij het maken van de afspraak. Er is plek voor maximaal één gast."
  },
  {
    num: "04",
    question: "Kan ik een bestaande tattoo laten aanpassen of een cover-up laten doen?",
    answer: "Ja, dit kan! Stuur van tevoren een foto van de tattoo die je wilt laten aanpassen of coveren, dan bespreken we de mogelijkheden."
  },
  {
    num: "05",
    question: "Wat zijn de openingstijden?",
    answer: "Er zijn geen vaste openingstijden. We plannen een afspraak op basis van onze beschikbaarheid. In overleg zijn avonduren en weekenden ook een optie."
  },
  {
    num: "06",
    question: "Wat kost een tattoo?",
    answer: "Stuur een berichtje met je wensen, dan kijken we samen wat bij jou past. Indien mogelijk geef ik een prijsindicatie. Bij grotere werken vraag ik om een aanbetaling."
  },
  {
    num: "07",
    question: "Hoe moet ik mijn tattoo verzorgen?",
    answer: "Aan het eind van de afspraak krijg je een nazorginstructie mee. Lees hier de nazorginstructie (PDF). Volg ook de persoonlijke instructies die je in de studio meekrijgt. Je kunt de PDF ook hieronder bij de formulieren downloaden.",
    links: [
      { text: "Lees hier de nazorginstructie (PDF)", href: "/downloads/nazorginstructie-tatoeage.pdf" }
    ]
  }
];

fs.writeFileSync('faq.json', JSON.stringify(faqs, null, 2));
console.log('Saved', faqs.length, 'FAQs to faq.json');
