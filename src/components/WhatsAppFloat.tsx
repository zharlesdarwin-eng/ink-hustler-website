import { MessageCircle } from 'lucide-react';

interface WhatsAppFloatProps {
  phone?: string;
}

export function WhatsAppFloat({ phone = '31631351642' }: WhatsAppFloatProps) {
  return (
    <a 
      className="whatsapp-float" 
      href={`https://wa.me/${phone}`} 
      target="_blank" 
      rel="noopener noreferrer" 
      aria-label="Direct WhatsApp sturen"
      title="Direct WhatsApp sturen: 06 - 31 35 16 42"
    >
      <MessageCircle size={28} />
    </a>
  );
}
