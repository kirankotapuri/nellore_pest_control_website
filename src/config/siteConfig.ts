export const SITE_CONFIG = {
  companyName: 'Nellore Pest Control',
  phone: '+91 94409 17184',
  phoneRaw: '+919440917184',
  whatsapp: '919440917184',
  email: 'nellorepestcontrol.official@gmail.com',
  hours: 'Mon – Sat · 8:00 AM – 8:00 PM',
  area: 'Nellore, Gudur, Kavali, Naidupeta & Sri City',
  googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Nellore+Pest+Control',
  /** Google Apps Script / n8n webhook URL for lead capture */
  webhookUrl:
    'https://script.google.com/macros/s/AKfycbx6AWZTjHfGEm9uqAMExbnGCiGcOeYpXYOYiz0EfQq3aA0NUBq3L-LoStlgy8uF9zFp4Q/exec',
  stats: [
    { value: 10, suffix: '+', labelKey: 'stats.years', fallbackLabel: 'Years of Experience' },
    { value: 1500, suffix: '+', labelKey: 'stats.properties', fallbackLabel: 'Properties Protected' },
    { value: 200, suffix: '+', labelKey: 'stats.piped', fallbackLabel: 'Sites Piped Pre-Construction' },
    { value: 4.8, suffix: '★', labelKey: 'stats.rating', fallbackLabel: 'Google Rating (184 Reviews)' },
  ],
};

export function getWhatsAppLink(message: string, langCode?: string): string {
  const tag = langCode ? `\n[Lang: ${langCode.toUpperCase()}]` : '';
  return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(message + tag)}`;
}
