export function ContactDetails() {
  return (
    <div className="contact-details">
      <div>
        <span className="mono">Adres</span>
        <address>Ink Hustler<br />Wolvenplein 25<br />3512 CK Utrecht</address>
      </div>
      <div>
        <span className="mono">Telefoon / WhatsApp</span>
        <span><a href="tel:0631351642">06 - 31 35 16 42</a></span>
      </div>
      <div>
        <span className="mono">E-mail</span>
        <span><a href="mailto:inkhustlertattoos@gmail.com">inkhustlertattoos@gmail.com</a></span>
      </div>
      <div>
        <span className="mono">KvK-nummer</span>
        <span>42166948</span>
      </div>
      <div>
        <span className="mono">Socials</span>
        <span>
          <a href="https://www.instagram.com/inkhustlertattoos/" target="_blank" rel="noopener noreferrer">Instagram: @Inkhustlertattoos</a><br />
          <a href="https://www.tiktok.com/@inkhustlertattoos" target="_blank" rel="noopener noreferrer">TikTok: @inkhustlertattoos</a>
        </span>
      </div>
    </div>
  );
}
