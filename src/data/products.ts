export type Weight = '250g' | '500g' | '1kg';

export const WEIGHTS: Weight[] = ['250g', '500g', '1kg'];

export type Product = {
  slug: string;
  name: string;
  short: string;
  badge: string;
  image: string;
  imageAlt: string;
  detail: string;
  fryNote: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: 'potato-chips',
    name: 'Ready-to-Fry Potato Chips',
    short: 'Crispy, thin-cut potato chips. Fry at home in 2-3 minutes.',
    badge: 'Bestseller',
    image:
      'https://images.pexels.com/photos/12118917/pexels-photo-12118917.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A wooden bowl of crispy potato chips',
    detail:
      'Thin-cut potato chips prepared at home and sent to you uncooked, so they reach your table hot and crispy straight from your own kadhai.',
    fryNote: 'Fry at home in 2-3 minutes.',
  },
  {
    slug: 'potato-katri',
    name: 'Potato Katri',
    short: 'Traditional thin potato slices, perfect with tea. Fry at home.',
    badge: 'Traditional',
    image:
      'https://images.pexels.com/photos/20220705/pexels-photo-20220705.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Golden fried potato katri served on a plate',
    detail:
      'Traditional thin potato slices made the Gujarati way — crisp outside, soft inside. The perfect companion for your evening tea.',
    fryNote: 'Fry at home.',
  },
  {
    slug: 'sabudana-chakri',
    name: 'Sabudana Chakri',
    short: 'Light, crunchy sabudana chakri. Fry at home.',
    badge: 'Fasting Special',
    image:
      'https://images.pexels.com/photos/34739831/pexels-photo-34739831.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Crispy sabudana chakri stacked on a plate',
    detail:
      'Light, crunchy sabudana chakri, hand-rolled and dried at home. A favourite during fasting days and with evening tea alike.',
    fryNote: 'Fry at home.',
  },
];

export function whatsappOrderLink(productName: string, weight?: Weight) {
  const suffix = weight ? ` (${weight})` : '';
  return `https://wa.me/919427082805?text=Hi, I want to order ${productName}${suffix}`;
}

export const PHONE_DISPLAY = '+91 94270 82805';
export const PHONE_TEL = 'tel:+919427082805';
export const EMAIL = 'hetdavegames@gmail.com';
