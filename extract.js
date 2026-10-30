const fs = require('fs');

console.log('--- FAQ EXTRACT ---');
const faqJs = fs.readFileSync('faq-chunk.js', 'utf8');
// Let's search for FAQ items in faqJs
const faqMatches = [...faqJs.matchAll(/question:"([^"]+)",answer:"([^"]+)"/g)];
if (faqMatches.length > 0) {
  faqMatches.forEach((m, i) => {
    console.log(`Q${i+1}: ${m[1]}`);
    console.log(`A${i+1}: ${m[2]}\n`);
  });
} else {
  // Let's find string patterns or objects
  console.log('Searching for FAQ patterns...');
  const idx = faqJs.indexOf('Kan ik zonder afspraak');
  if (idx !== -1) {
    console.log(faqJs.substring(Math.max(0, idx - 200), idx + 800));
  }
}

console.log('--- PORTFOLIO EXTRACT ---');
const portfolioJs = fs.readFileSync('portfolio-chunk.js', 'utf8');
const pIdx = portfolioJs.indexOf('Romeinse cijfers');
if (pIdx !== -1) {
  console.log(portfolioJs.substring(Math.max(0, pIdx - 300), pIdx + 1200));
} else {
  // check chunk-504
  const c504 = fs.readFileSync('chunk-504.js', 'utf8');
  const cIdx = c504.indexOf('Romeinse cijfers');
  if (cIdx !== -1) {
    console.log('Found in chunk-504:');
    console.log(c504.substring(Math.max(0, cIdx - 300), cIdx + 1200));
  }
}
