import { useState } from 'react';
import { MessageCircle, Copy, Check } from 'lucide-react';

export function WhatsAppIntake() {
  const [intakeType, setIntakeType] = useState('Portret (Realistisch)');
  const [intakePlacement, setIntakePlacement] = useState('Onderarm');
  const [intakeDetails, setIntakeDetails] = useState('');
  const [copiedIntake, setCopiedIntake] = useState(false);

  const formattedIntakeMessage = `Hoi Ink Hustler! 👋

Ik wil graag een aanvraag doen:
- Stijl / Kunstvorm: ${intakeType}
- Plaatsing / Formaat: ${intakePlacement}${intakeDetails.trim() ? `\n- Toelichting: ${intakeDetails.trim()}` : ''}

Kunnen we samen kijken naar de mogelijkheden?`;

  return (
    <div className="intake-generator">
      <div className="intake-group">
        <label className="intake-label">1. Kies gewenste stijl / kunstvorm</label>
        <div className="intake-pills">
          {['Portret (Realistisch)', 'Realisme / Black & Grey', 'Cover-up / Vernieuwing', 'Werk op doek (Schilderij)', 'Lettering / Anders'].map(type => (
            <button
              key={type}
              type="button"
              className={`intake-pill ${intakeType === type ? 'active' : ''}`}
              onClick={() => setIntakeType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="intake-group">
        <label className="intake-label">2. Plaatsing op het lichaam / Formaat</label>
        <div className="intake-pills">
          {['Onderarm', 'Bovenarm / Sleeve', 'Borst / Ribben', 'Rug', 'Been / Kuit', 'Anders / Overleg'].map(place => (
            <button
              key={place}
              type="button"
              className={`intake-pill ${intakePlacement === place ? 'active' : ''}`}
              onClick={() => setIntakePlacement(place)}
            >
              {place}
            </button>
          ))}
        </div>
      </div>

      <div className="intake-group">
        <label className="intake-label">3. Korte toelichting of eigen wensen (optioneel)</label>
        <textarea
          className="intake-textarea"
          placeholder="Bijv. zwart-wit portret van 15cm, referentiefoto aanwezig, of graag advies over compositie..."
          value={intakeDetails}
          onChange={(e) => setIntakeDetails(e.target.value)}
        />
      </div>

      <div className="intake-preview">
        <div className="intake-preview-title">
          <span>Voorbeeld van jouw bericht</span>
          <button
            type="button"
            className="text-link"
            style={{ fontSize: '11px', gap: '4px' }}
            onClick={() => {
              navigator.clipboard.writeText(formattedIntakeMessage);
              setCopiedIntake(true);
              setTimeout(() => setCopiedIntake(false), 2000);
            }}
          >
            {copiedIntake ? <Check size={13} /> : <Copy size={13} />}
            {copiedIntake ? 'Gekopieerd!' : 'Kopieer tekst'}
          </button>
        </div>
        <p className="intake-preview-text">{formattedIntakeMessage}</p>
      </div>

      <a
        href={`https://wa.me/31631351642?text=${encodeURIComponent(formattedIntakeMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="intake-btn-send"
      >
        <MessageCircle size={20} />
        <span>Verstuur aanvraag via WhatsApp</span>
      </a>
    </div>
  );
}
