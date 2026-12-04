import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsAppButton() {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const getVal = (id: string) =>
      (
        document.getElementById(id) as
          | HTMLInputElement
          | HTMLSelectElement
          | HTMLTextAreaElement
          | null
      )?.value?.trim() || '';

    const fullName = getVal('demo-name');
    const schoolName = getVal('demo-school');
    const email = getVal('demo-email');

    if (fullName || schoolName || email) {
      event.preventDefault();
      const url = buildWhatsAppUrl({
        fullName,
        schoolName,
        role: getVal('demo-role'),
        email,
        phone: getVal('demo-phone'),
        busCount: getVal('demo-buses'),
        message: getVal('demo-message'),
      });
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Chat with KidRoute on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-[#0B1F4B]/25 transition-all hover:scale-105 hover:bg-[#20BD5A] sm:pr-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-xs font-bold tracking-wide sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
