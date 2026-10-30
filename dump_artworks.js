const fs = require('fs');
const content = fs.readFileSync('chunk-504.js', 'utf8');

// Let's dump all 33 artworks
const artworks = [];

const fMatches = [
  "Schilderij van een piranha met een Braziliaanse vlag en stadsgebouwen",
  "Kunstwerk met mieren op een architecturale oneindigheidsvorm",
  "Geschilderd portret van een man met een baard",
  "Realistisch kunstwerk van handen met een rozenkrans en kruis",
  "Schilderij van een tram in een besneeuwde straat bij nacht",
  "Gedetailleerd figuratief kunstwerk met een centrale figuur en een versierde omlijsting",
  "Gedetailleerde compositie met meerdere figuren onder een maan",
  "Expressief kunstwerk van verweven menselijke figuren",
  "Dubbelportret van een vrouw en een man met een bril",
  "Dubbelportret van twee jonge kinderen",
  "Landschap met bomen en hun weerspiegeling in het water",
  "Portret van een man met tatoeages op zijn borst",
  "Getekend portret van een lachende vrouw",
  "Panoramisch landschap met bebouwing aan het water",
  "Landschap met een zeilboot aan een kade"
];

fMatches.forEach((alt, a) => {
  let t = String(a + 1).padStart(2, "0");
  artworks.push({
    id: `artwork-${t}`,
    title: `Werk op doek ${t}`,
    category: "doek",
    detail: "Eigen werk · doek",
    alt: alt,
    thumb: `/api/portfolio-images/artwork-${t}.webp`,
    original: `/api/portfolio-images/artwork-${t}-original.jpg`
  });
});

const remaining = [
  {alt:"Getekend rond Ink Hustler-ontwerp met een tattoo-machine",category:"doek",title:"Tattoo-machine · ontwerp"},
  {alt:"Detail van getekende biddende handen met rozenkrans en lettering",category:"doek",title:"Biddende handen · detail"},
  {alt:"Potloodtekening van biddende handen met stralen en Ink Hustler-lettering",category:"doek",title:"Biddende handen · schets"},
  {alt:"Uitgewerkte tekening van biddende handen en een rozenkrans",category:"doek",title:"Biddende handen · studie"},
  {alt:"Ink Hustler-shirt met een gedetailleerde illustratie van handen",category:"atelier",title:"Ink Hustler · shirt"},
  {alt:"Ontwerp met rozenkrans, handen en Ink Hustler Tattoo-lettering",category:"atelier",title:"Handen · shirtontwerp"},
  {alt:"Voorzijde van een zwart Ink Hustler-shirt",category:"atelier",title:"Studio essentials · voorzijde"},
  {alt:"Achterzijde van een zwart shirt met Ink Hustler-illustratie",category:"atelier",title:"Studio essentials · achterzijde"},
  {alt:"Ink Hustler Tattoos-letterontwerp met ornamenten en een stadsgezicht",category:"doek",title:"Lettering · stadsgezicht"},
  {alt:"Gouden Ink Hustler Tattoos-letterontwerp met tattoo-machines en ornamenten",category:"atelier",title:"Ink Hustler · embleem"},
  {alt:"Zwart visitekaartje met goudkleurige Ink Hustler-opdruk",category:"atelier",title:"Ink Hustler · visitekaart"},
  {alt:"Sierlijk Ink Hustler Tattoos-woordmerk in goud op zwart",category:"atelier",title:"Ink Hustler · lettering"},
  {alt:"Tattoo van Romeinse cijfers langs een onderarm",category:"huid",title:"Romeinse cijfers · onderarm"},
  {alt:"Detail van een sierlijke zwarte lettering-tattoo op de huid",category:"huid",title:"Lettering · detail"},
  {alt:"Zwarte lettering-tattoo met gebogen lijnen en scherpe uiteinden",category:"huid",title:"Lettering · lijnwerk"},
  {alt:"Portret van de kunstenaar in een zwart shirt",category:"atelier",title:"De kunstenaar"},
  {alt:"Gedetailleerde tattoo-sleeve met portret en ornamenten op een arm",category:"huid",title:"Portret · sleeve"},
  {alt:"Uitgebreide tattoo met gezichten en sierlijke patronen op een bovenarm",category:"huid",title:"Blackwork · bovenarm"}
];

remaining.forEach((e, a) => {
  let t = String(a + 16).padStart(2, "0");
  artworks.push({
    id: `artwork-${t}`,
    title: e.title,
    category: e.category,
    detail: `Eigen werk · ${e.category === "atelier" ? "atelier" : e.category}`,
    alt: e.alt,
    thumb: `/api/portfolio-images/artwork-${t}-color.webp`,
    original: `/api/portfolio-images/artwork-${t}-original.jpg`
  });
});

fs.writeFileSync('artworks.json', JSON.stringify(artworks, null, 2));
console.log('Saved', artworks.length, 'artworks to artworks.json');
