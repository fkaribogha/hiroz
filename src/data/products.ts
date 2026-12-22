import type { Product, ProductSize } from "./types";


export const ALL_SIZES: ProductSize[] = ['S', 'M', 'L', 'XL', '2XL', '3XL'];

export const PRODUCTS: Product[] = [
  // Page 1 of All Products (matches hiroz-products screen)
  {
    id: 'patent-combat-boots',
    title: 'PATENT COMBAT BOOTS',
    price: 5000,
    image: '/assets/hiroz/boots-black.png',
    gallery: [
      '/assets/hiroz/boots-black.png',
      '/assets/hiroz/sneaker-red-white.png',
      '/assets/hiroz/sneaker-grey.png',
    ],
    category: 'Footwear',
    sizes: ALL_SIZES,
    description:
      'High-gloss patent lace-up combat boots engineered with chunky lugged soles and side-zip closure.',
    relatedIds: ['fire-red-high-tops', 'cloud-runner-sneakers', 'shearling-moto-jacket'],
  },
  {
    id: 'anesthesia-graphic-tee',
    title: 'ANESTHESIA GRAPHIC TEE',
    price: 5000,
    image: '/assets/hiroz/tee-anesthesia-hd.png',
    gallery: [
      '/assets/hiroz/tee-anesthesia-hd.png',
      '/assets/hiroz/tee-precision-pink.png',
      '/assets/hiroz/tee-balance-black.png',
    ],
    category: 'Streetwear & Tees',
    sizes: ALL_SIZES,
    description:
      'Relaxed drop-shoulder heavyweight cotton tee featuring custom neon-portrait back and chest artwork.',
    relatedIds: ['world-is-yours-tank', 'distressed-denim-shorts', 'fire-red-high-tops'],
  },
  {
    id: 'pure-white-crew-tee',
    title: 'PURE WHITE CREW TEE',
    price: 5000,
    image: '/assets/hiroz/tee-white-hanger.png',
    gallery: [
      '/assets/hiroz/tee-white-hanger.png',
      '/assets/hiroz/tee-grey-model.png',
      '/assets/hiroz/tee-world-yours.png',
    ],
    category: 'Streetwear & Tees',
    sizes: ALL_SIZES,
    description:
      'Essential 240gsm combed cotton crewneck t-shirt in crisp optic white with ribbed collar.',
    relatedIds: ['essential-grey-tee', 'raw-hem-white-shorts', 'navy-chino-trousers'],
  },
  {
    id: 'raw-hem-white-shorts',
    title: 'RAW HEM WHITE SHORTS',
    price: 5000,
    image: '/assets/hiroz/shorts-white-denim.png',
    gallery: [
      '/assets/hiroz/shorts-white-denim.png',
      '/assets/hiroz/shorts-blue-denim.png',
      '/assets/hiroz/bandana-top.png',
    ],
    category: 'Streetwear & Tees',
    sizes: ALL_SIZES,
    description:
      'High-rise rigid cotton denim shorts finished with subtle frayed hem and five-pocket hardware.',
    relatedIds: ['distressed-denim-shorts', 'crimson-paisley-top', 'pure-white-crew-tee'],
  },
  {
    id: 'world-is-yours-tank',
    title: 'WORLD IS YOURS TANK',
    price: 5000,
    image: '/assets/hiroz/tee-world-yours.png',
    gallery: [
      '/assets/hiroz/tee-world-yours.png',
      '/assets/hiroz/tee-layer-you.png',
      '/assets/hiroz/tee-anesthesia-hd.png',
    ],
    category: 'Streetwear & Tees',
    sizes: ALL_SIZES,
    description:
      'Sleeveless boxy street cut tee with distressed stencil chest print in breathable jersey.',
    relatedIds: ['anesthesia-graphic-tee', 'layered-art-graphic-tee', 'distressed-denim-shorts'],
  },
  {
    id: 'distressed-denim-shorts',
    title: 'DISTRESSED DENIM SHORTS',
    price: 5000,
    image: '/assets/hiroz/shorts-blue-denim.png',
    gallery: [
      '/assets/hiroz/shorts-blue-denim.png',
      '/assets/hiroz/shorts-white-denim.png',
      '/assets/hiroz/bandana-top.png',
    ],
    category: 'Streetwear & Tees',
    sizes: ALL_SIZES,
    description:
      'Light-wash vintage denim shorts featuring whiskered distressing and frayed cuff detailing.',
    relatedIds: ['raw-hem-white-shorts', 'crimson-paisley-top', 'fire-red-high-tops'],
  },
  {
    id: 'layered-art-graphic-tee',
    title: 'LAYERED ART GRAPHIC TEE',
    price: 5000,
    image: '/assets/hiroz/tee-layer-you.png',
    gallery: [
      '/assets/hiroz/tee-layer-you.png',
      '/assets/hiroz/tee-anesthesia-hd.png',
      '/assets/hiroz/tee-balance-black.png',
    ],
    category: 'Streetwear & Tees',
    sizes: ALL_SIZES,
    description:
      'Jet-black oversized statement tee with multi-tone illustration and bold collegiate typography.',
    relatedIds: ['anesthesia-graphic-tee', 'dual-graphic-oversized-tee', 'world-is-yours-tank'],
  },
  {
    id: 'essential-grey-tee',
    title: 'ESSENTIAL GREY TEE',
    price: 5000,
    image: '/assets/hiroz/tee-grey-model.png',
    gallery: [
      '/assets/hiroz/tee-grey-model.png',
      '/assets/hiroz/tee-white-hanger.png',
      '/assets/hiroz/trousers-navy.png',
    ],
    category: 'New Arrivals',
    section: 'new-arrivals',
    sizes: ALL_SIZES,
    description:
      'Tailored everyday heather-slate cotton t-shirt cut for a clean silhouette across every layer.',
    relatedIds: ['pure-white-crew-tee', 'dual-graphic-oversized-tee', 'navy-chino-trousers'],
  },

  // Homepage New Arrivals (remaining 3)
  {
    id: 'dual-graphic-oversized-tee',
    title: 'DUAL GRAPHIC OVERSIZED TEE',
    price: 5000,
    image: '/assets/hiroz/tee-graphic-duo.png',
    gallery: [
      '/assets/hiroz/tee-graphic-duo.png',
      '/assets/hiroz/tee-anesthesia-hd.png',
      '/assets/hiroz/tee-balance-black.png',
    ],
    category: 'New Arrivals',
    section: 'new-arrivals',
    sizes: ALL_SIZES,
    description:
      'Heavyweight boxy street tee featuring vibrant full-back illustration and dropped shoulder seams.',
    relatedIds: ['anesthesia-graphic-tee', 'layered-art-graphic-tee', 'essential-grey-tee'],
  },
  {
    id: 'crimson-paisley-top',
    title: 'CRIMSON PAISLEY TOP',
    price: 5000,
    image: '/assets/hiroz/bandana-top.png',
    gallery: [
      '/assets/hiroz/bandana-top.png',
      '/assets/hiroz/ankara-two-piece.png',
      '/assets/hiroz/shorts-blue-denim.png',
    ],
    category: 'New Arrivals',
    section: 'new-arrivals',
    sizes: ALL_SIZES,
    description:
      'Structured handkerchief-cut scarf top in crimson and cobalt paisley silk-touch cotton.',
    relatedIds: ['heritage-stripe-set', 'distressed-denim-shorts', 'raw-hem-white-shorts'],
  },
  {
    id: 'heritage-stripe-set',
    title: 'HERITAGE STRIPE SET',
    price: 5000,
    image: '/assets/hiroz/ankara-two-piece.png',
    gallery: [
      '/assets/hiroz/ankara-two-piece.png',
      '/assets/hiroz/bandana-top.png',
      '/assets/hiroz/suit-red-lady.png',
    ],
    category: 'New Arrivals',
    section: 'new-arrivals',
    sizes: ALL_SIZES,
    description:
      'Artisanal woven indigo-and-crimson striped two-piece ensemble with matching headwrap.',
    relatedIds: ['crimson-paisley-top', 'crimson-power-suit', 'midnight-tailored-blazer'],
  },

  // Homepage Classic Wears (4 items)
  {
    id: 'pinstripe-tailored-suit',
    title: 'PINSTRIPE TAILORED SUIT',
    price: 5000,
    image: '/assets/hiroz/suit-pinstripe.png',
    gallery: [
      '/assets/hiroz/suit-pinstripe.png',
      '/assets/hiroz/suit-black-man.png',
      '/assets/hiroz/trousers-navy.png',
    ],
    category: 'Classic Wears',
    section: 'classic-wears',
    sizes: ALL_SIZES,
    description:
      'Double-breasted charcoal chalk-stripe wool-blend suit tailored with sharp peak lapels.',
    relatedIds: ['noir-classic-suit', 'midnight-tailored-blazer', 'navy-chino-trousers'],
  },
  {
    id: 'midnight-tailored-blazer',
    title: 'MIDNIGHT TAILORED BLAZER',
    price: 5000,
    image: '/assets/hiroz/blazer-black-lady.png',
    gallery: [
      '/assets/hiroz/blazer-black-lady.png',
      '/assets/hiroz/suit-red-lady.png',
      '/assets/hiroz/suit-pinstripe.png',
    ],
    category: 'Classic Wears',
    section: 'classic-wears',
    sizes: ALL_SIZES,
    description:
      'Structured single-breasted evening blazer in matte black suiting with satin-lined sleeves.',
    relatedIds: ['crimson-power-suit', 'pinstripe-tailored-suit', 'noir-classic-suit'],
  },
  {
    id: 'crimson-power-suit',
    title: 'CRIMSON POWER SUIT',
    price: 5000,
    image: '/assets/hiroz/suit-red-lady.png',
    gallery: [
      '/assets/hiroz/suit-red-lady.png',
      '/assets/hiroz/blazer-black-lady.png',
      '/assets/hiroz/bandana-top.png',
    ],
    category: 'Classic Wears',
    section: 'classic-wears',
    sizes: ALL_SIZES,
    description:
      'Architectural scarlet tailored two-piece suit featuring wide-leg drape trousers and belted waist.',
    relatedIds: ['midnight-tailored-blazer', 'pinstripe-tailored-suit', 'heritage-stripe-set'],
  },
  {
    id: 'noir-classic-suit',
    title: 'NOIR CLASSIC SUIT',
    price: 5000,
    image: '/assets/hiroz/suit-black-man.png',
    gallery: [
      '/assets/hiroz/suit-black-man.png',
      '/assets/hiroz/suit-pinstripe.png',
      '/assets/hiroz/trousers-navy.png',
    ],
    category: 'Classic Wears',
    section: 'classic-wears',
    sizes: ALL_SIZES,
    description:
      'Two-button jet-black formal jacket with crisp structured shoulders and full interior lining.',
    relatedIds: ['pinstripe-tailored-suit', 'navy-chino-trousers', 'midnight-tailored-blazer'],
  },

  // Homepage Best Deals (4 items with originalPrice: 15000)
  {
    id: 'navy-chino-trousers',
    title: 'NAVY CHINO TROUSERS',
    price: 5000,
    originalPrice: 15000,
    image: '/assets/hiroz/trousers-navy.png',
    gallery: [
      '/assets/hiroz/trousers-navy.png',
      '/assets/hiroz/suit-black-man.png',
      '/assets/hiroz/essential-grey-tee.png'.replace('essential-grey-tee.png', 'tee-grey-model.png'),
    ],
    category: 'Best Deals',
    section: 'best-deals',
    sizes: ALL_SIZES,
    description:
      'Slim-straight midnight navy tailored trousers crafted from stretch cotton twill.',
    relatedIds: ['fire-red-high-tops', 'shearling-moto-jacket', 'cloud-runner-sneakers'],
  },
  {
    id: 'fire-red-high-tops',
    title: 'FIRE RED HIGH-TOPS',
    price: 5000,
    originalPrice: 15000,
    image: '/assets/hiroz/sneaker-red-white.png',
    gallery: [
      '/assets/hiroz/sneaker-red-white.png',
      '/assets/hiroz/sneaker-grey.png',
      '/assets/hiroz/boots-black.png',
    ],
    category: 'Best Deals',
    section: 'best-deals',
    sizes: ALL_SIZES,
    description:
      'Retro court high-top sneakers in tumbled white leather with crimson accents and translucent sole.',
    relatedIds: ['cloud-runner-sneakers', 'patent-combat-boots', 'shearling-moto-jacket'],
  },
  {
    id: 'shearling-moto-jacket',
    title: 'SHEARLING MOTO JACKET',
    price: 5000,
    originalPrice: 15000,
    image: '/assets/hiroz/jacket-shearling.png',
    gallery: [
      '/assets/hiroz/jacket-shearling.png',
      '/assets/hiroz/suit-black-man.png',
      '/assets/hiroz/boots-black.png',
    ],
    category: 'Best Deals',
    section: 'best-deals',
    sizes: ALL_SIZES,
    description:
      'Heavy-grain black leather aviator jacket lined with plush shearling collar and cuffs.',
    relatedIds: ['patent-combat-boots', 'navy-chino-trousers', 'fire-red-high-tops'],
  },
  {
    id: 'cloud-runner-sneakers',
    title: 'CLOUD RUNNER SNEAKERS',
    price: 5000,
    originalPrice: 15000,
    image: '/assets/hiroz/sneaker-grey.png',
    gallery: [
      '/assets/hiroz/sneaker-grey.png',
      '/assets/hiroz/sneaker-red-white.png',
      '/assets/hiroz/boots-black.png',
    ],
    category: 'Best Deals',
    section: 'best-deals',
    sizes: ALL_SIZES,
    description:
      'Lightweight knit mesh athletic runners in pearl grey with sculpted cushioned midsole.',
    relatedIds: ['fire-red-high-tops', 'patent-combat-boots', 'essential-grey-tee'],
  },

  // Additional gallery graphic tees (Page 3 of All Products)
  {
    id: 'precision-pink-tee',
    title: 'PRECISION GRAPHIC TEE',
    price: 5000,
    image: '/assets/hiroz/tee-precision-pink.png',
    gallery: [
      '/assets/hiroz/tee-precision-pink.png',
      '/assets/hiroz/tee-anesthesia-hd.png',
      '/assets/hiroz/tee-balance-black.png',
    ],
    category: 'Streetwear & Tees',
    sizes: ALL_SIZES,
    description:
      'Blush-pink heavyweight jersey t-shirt with crisp varsity white ringer trim and chest print.',
    relatedIds: ['anesthesia-graphic-tee', 'balance-graphic-tee', 'pure-white-crew-tee'],
  },
  {
    id: 'balance-graphic-tee',
    title: 'BALANCE GRAPHIC TEE',
    price: 5000,
    image: '/assets/hiroz/tee-balance-black.png',
    gallery: [
      '/assets/hiroz/tee-balance-black.png',
      '/assets/hiroz/tee-anesthesia-hd.png',
      '/assets/hiroz/tee-precision-pink.png',
    ],
    category: 'Streetwear & Tees',
    sizes: ALL_SIZES,
    description:
      'Relaxed black graphic tee printed with vibrant retro nutrition-wheel artwork on combed cotton.',
    relatedIds: ['anesthesia-graphic-tee', 'precision-pink-tee', 'layered-art-graphic-tee'],
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}