import { siteContent } from '../config/siteContent';

export interface WhatsAppDemoDetails {
  fullName?: string;
  schoolName?: string;
  role?: string;
  email?: string;
  phone?: string;
  busCount?: string;
  message?: string;
}

export function buildWhatsAppUrl(details?: WhatsAppDemoDetails): string {
  const hasDetails = Boolean(details?.fullName || details?.schoolName || details?.email);

  const lines = hasDetails
    ? [
        'Hello KidRoute Team, I would like to request a demo:',
        `• Name: ${details?.fullName || 'Not provided'}`,
        `• School / Organization: ${details?.schoolName || 'Not provided'}`,
        `• Role: ${details?.role || 'Principal'}`,
        `• Email: ${details?.email || 'Not provided'}`,
        `• Phone: ${details?.phone || 'Not provided'}`,
        `• Number of Buses: ${details?.busCount || 'Not specified'}`,
        `• Message: ${details?.message || 'Please share a KidRoute walkthrough.'}`,
      ]
    : [
        'Hello KidRoute Team! I would like to request a demo and learn more about KidRoute school bus tracking.',
      ];

  return `https://wa.me/${siteContent.brand.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
