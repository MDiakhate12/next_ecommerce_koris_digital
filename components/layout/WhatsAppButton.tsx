const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER as string;

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      aria-label="Contacter sur WhatsApp"
    >
      <i className="ph ph-whatsapp-logo"></i>
      <span className="whatsapp-btn__tooltip">Discutons sur WhatsApp</span>
    </a>
  );
}
