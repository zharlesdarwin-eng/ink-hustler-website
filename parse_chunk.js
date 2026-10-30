const fs = require('fs');
const content = fs.readFileSync('chunk-504.js', 'utf8');

// FAQ extraction
console.log('=== FAQ ITEMS ===');
const faqStart = content.indexOf('Kan ik zonder afspraak');
console.log(content.substring(faqStart - 500, faqStart + 3500));

// Portfolio extraction
console.log('\n=== PORTFOLIO ITEMS ===');
const portStart = content.indexOf('Romeinse cijfers');
console.log(content.substring(portStart - 3000, portStart + 1500));
