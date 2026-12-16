export type Product = {
  slug: string;
  name: string;
  short: string;
  badge: string;
  cardClass: string;
  detail: string;
  fryNote: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: 'potato-chips',
    name: 'Ready-to-Fry Potato Chips',
    short: 'Crispy, thin-cut potato chips. Fry at home in 2-3 minutes.',
    badge: 'Bestseller',
    cardClass: 'from-turmeric/25 via-ivory to-turmeric/10',
    detail:
      'Thin-cut potato chips prepared at home and sent to you uncooked, so they reach your table hot and crispy straight from your own kadhai.',
    fryNote: 'Fry at home in 2-3 minutes.',
  },
  {
    slug: 'potato-katri',
    name: 'Potato Katri',
    short: 'Traditional thin potato slices, perfect with tea. Fry at home.',
    badge: 'Traditional',
    cardClass: 'from-terracotta/25 via-ivory to-terracotta/10',
    detail:
      'Traditional thin potato slices made the Gujarati way — crisp outside, soft inside. The perfect companion for your evening tea.',
    fryNote: 'Fry at home.',
  },
  {
    slug: 'sabudana-chakri',
    name: 'Sabudana Chakri',
    short: 'Light, crunchy sabudana chakri. Fry at home.',
    badge: 'Fasting Special',
    cardClass: 'from-forest/15 via-ivory to-forest/5',
    detail:
      'Light, crunchy sabudana chakri, hand-rolled and dried at home. A favourite during fasting days and with evening tea alike.',
    fryNote: 'Fry at home.',
  },
];

export function whatsappOrderLink(productName: string) {
  return `https://wa.me/919427082805?text=Hi, I want to order ${productName}`;
}

export const PHONE_DISPLAY = '+91 94270 82805';
export const PHONE_TEL = 'tel:+919427082805';
export const EMAIL = 'hetdavegames@gmail.com';
