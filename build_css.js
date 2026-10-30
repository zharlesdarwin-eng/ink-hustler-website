const fs = require('fs');
let css = fs.readFileSync('style.css', 'utf8');

const extra = `
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: #151513f2;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
}
.lightbox-container {
  width: 100vw;
  height: 100dvh;
}
.nav.open {
  display: flex !important;
}
.filter-button.active {
  background: #151513;
  color: #e9e7e0;
}
`;

fs.writeFileSync('src/index.css', css + extra);
console.log('src/index.css created successfully, length:', (css + extra).length);
