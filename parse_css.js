const fs = require('fs');
const css = fs.readFileSync('style.css', 'utf8');

// Find CSS variables (:root or similar)
console.log('=== CSS VARIABLES ===');
const rootMatch = css.match(/:root\s*\{([^}]+)\}/);
if (rootMatch) {
  console.log(rootMatch[1]);
} else {
  console.log('No direct :root found, searching for var(--...');
  const vars = [...new Set(css.match(/--[\w-]+/g))];
  console.log('Variables found:', vars.slice(0, 30));
}

// Check font-family
console.log('\n=== FONT FAMILIES ===');
const fontMatches = [...new Set(css.match(/font-family:[^;]+/g))];
console.log(fontMatches);

// Check colors / background colors
console.log('\n=== KEY COLORS ===');
const hexMatches = [...new Set(css.match(/#[0-9a-fA-F]{3,8}\b/g))];
console.log('Hex colors:', hexMatches);

// Check breakpoints
console.log('\n=== MEDIA QUERIES ===');
const mediaMatches = [...new Set(css.match(/@media[^{]+/g))];
console.log('Media queries:', mediaMatches);
