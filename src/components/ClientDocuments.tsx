import { Download, ArrowUpRight } from 'lucide-react';

interface DocumentItem {
  badge: string;
  title: string;
  desc: string;
  pdfPath: string;
  downloadName: string;
}

const documents: DocumentItem[] = [
  {
    badge: 'PDF · LCHV · 1 pagina',
    title: 'Toestemmingsformulier',
    desc: 'Het officiële toestemmingsformulier voor tatoeages. Dit formulier vullen we samen in tijdens je afspraak in de cel op het Wolvenplein.',
    pdfPath: '/downloads/toestemmingsformulier-tatoeage.pdf',
    downloadName: 'Toestemmingsformulier-tatoeage.pdf'
  },
  {
    badge: 'PDF · 1 pagina',
    title: 'Nazorginstructie',
    desc: 'Praktische instructies voor het verzorgen van je nieuwe tatoeage tijdens het genezen. Lees deze goed door en volg ook de persoonlijke uitleg die je bij je afspraak krijgt.',
    pdfPath: '/downloads/nazorginstructie-tatoeage.pdf',
    downloadName: 'Nazorginstructie-tatoeage.pdf'
  },
  {
    badge: 'PDF · LCHV · februari 2025 · 2 pagina’s',
    title: 'Risico’s van tatoeages en PMU',
    desc: 'Informatie over mogelijke risico’s, hygiëne en omstandigheden waarbij je beter eerst een arts kunt raadplegen. Lees dit vóór je afspraak en bespreek eventuele vragen in de studio.',
    pdfPath: '/downloads/risicos-tatoeages-en-pmu.pdf',
    downloadName: 'Informatie-risicos-tatoeages-en-PMU.pdf'
  }
];

export function ClientDocuments() {
  return (
    <div className="consent-content">
      <span className="eyebrow">Documenten &amp; Nazorg</span>
      <h2>OFFICIËLE FORMULIEREN.</h2>
      <p>Bij Ink Hustler staat hygiëne en veiligheid voorop. Hieronder vind je de officiële nazorginstructies en het toestemmingsformulier.</p>
      
      <div className="client-documents-grid">
        {documents.map((doc, idx) => (
          <article key={idx} className="client-document">
            <div>
              <span className="mono document-detail">{doc.badge}</span>
              <h3>{doc.title}</h3>
              <p>{doc.desc}</p>
            </div>
            <div className="document-actions">
              <a className="button-solid" href={doc.pdfPath} download={doc.downloadName}>
                Download PDF <Download size={19} />
              </a>
              <a className="consent-source" href={doc.pdfPath} target="_blank" rel="noopener noreferrer">
                Bekijk PDF <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="consent-notice">De website verzamelt geen ingevulde formulieren. Bespreek en onderteken het toestemmingsformulier in de studio. Bespreek persoonlijke of medische informatie vertrouwelijk met de tatoeëerder.</p>
    </div>
  );
}
