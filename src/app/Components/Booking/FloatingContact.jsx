import { SITE, whatsappUrl } from '@/app/Data/site';

/* Always-visible WhatsApp (when the number is set) and call buttons. */
export default function FloatingContact() {
  const wa = whatsappUrl('Hello Pioneer, I would like to book a service for my car.');
  return (
    <div className="pb-float">
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className="pb-float-btn pb-float-wa" aria-label="Chat on WhatsApp">
          <i className="bi bi-whatsapp"></i>
        </a>
      )}
      <a href={`tel:${SITE.phone}`} className="pb-float-btn pb-float-call" aria-label={`Call ${SITE.phone}`}>
        <i className="bi bi-telephone-fill"></i>
      </a>
    </div>
  );
}
