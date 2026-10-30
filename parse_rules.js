const fs = require('fs');
const css = fs.readFileSync('style.css', 'utf8');

const targetClasses = [
  'body',
  '.site-shell',
  '.header',
  '.hero',
  '.hero-heading',
  '.display',
  '.eyebrow',
  '.mono',
  '.work-grid',
  '.work-card',
  '.work-image',
  '.lightbox',
  '.faq-list',
  '.faq-item',
  '.consent-panel',
  '.footer',
  '.whatsapp-float',
  '.text-link',
  '.button-solid',
  '.filter-button'
];

targetClasses.forEach(c => {
  const reg = new RegExp(`(${c.replace('.', '\\.')}\\s*\\{[^}]+\\})`, 'g');
  const m = css.match(reg);
  if (m) {
    console.log(`\n/* ${c} */`);
    console.log(m.slice(0, 3).join('\n'));
  }
});
