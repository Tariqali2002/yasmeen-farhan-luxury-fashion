import { Product, Collection, JournalPost, CustomerInquiry, AppointmentRequest, UserProfile } from '../types';

export const INITIAL_COLLECTIONS: Collection[] = [
  {
    id: 'col-midnight-bloom',
    name: 'MIDNIGHT BLOOM',
    slug: 'midnight-bloom',
    season: 'SPRING / SUMMER',
    year: 2026,
    tagline: 'Sculptural drapery, organic contours, and dark botanical poetry.',
    description: 'An exploration of nocturnal blossoms rendered in heavyweight Italian silk, fluid crepes, and gossamer organza overlays. Each garment balances architectural restraint with romantic abandon.',
    heroImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop',
    lookbookImages: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop'
    ],
    featured: true,
    productIds: ['prod-1', 'prod-2', 'prod-4', 'prod-7']
  },
  {
    id: 'col-desert-silk',
    name: 'DESERT SILK',
    slug: 'desert-silk',
    season: 'RESORT / CRUISE',
    year: 2026,
    tagline: 'Warm terracotta hues, cascading dunes of chiffon, and gilded sun-washed tailoring.',
    description: 'Inspired by the quiet majesty of shifting desert winds, raw sand dunes, and the warmth of sunset horizons. Features bias-cut gowns and structured linen-silk outerwear.',
    heroImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop',
    lookbookImages: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop'
    ],
    featured: false,
    productIds: ['prod-3', 'prod-5', 'prod-8']
  },
  {
    id: 'col-after-the-rose',
    name: 'AFTER THE ROSE',
    slug: 'after-the-rose',
    season: 'AUTUMN / WINTER COUTURE',
    year: 2026,
    tagline: 'Deep mulberry velvets, micro-pleated tulle, and hand-sculpted corsetry.',
    description: 'A study in quiet opulence and theatrical silhouette. Heavy crushed velvets paired with whisper-weight sheer capes and antique brass hardware details.',
    heroImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop',
    lookbookImages: [
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop'
    ],
    featured: true,
    productIds: ['prod-6', 'prod-9', 'prod-10']
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'The Noir Cascade Gown',
    slug: 'noir-cascade-gown',
    tagline: 'Floor-length bias-cut silk crepe with architectural back drape',
    description: 'An ethereal evening statement crafted from lustrous double-faced silk morocain. Features a sculpted high halter neckline that descends into a dramatic sweeping cowl back and subtle train. Designed to move with effortless liquid grace.',
    price: 2850,
    compareAtPrice: 3200,
    category: 'EVENING WEAR',
    collectionId: 'col-midnight-bloom',
    collectionName: 'MIDNIGHT BLOOM',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Midnight Ink', hex: '#16151A' },
      { name: 'Mulberry Wine', hex: '#542C3A' },
      { name: 'Porcelain White', hex: '#F6F1EA' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    variants: [
      { id: 'v-1-1', size: 'XS', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-NCG-001-XS', inventory: 4 },
      { id: 'v-1-2', size: 'S', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-NCG-001-S', inventory: 6 },
      { id: 'v-1-3', size: 'M', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-NCG-001-M', inventory: 5 },
      { id: 'v-1-4', size: 'L', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-NCG-001-L', inventory: 2 },
      { id: 'v-1-5', size: 'S', color: 'Mulberry Wine', colorHex: '#542C3A', sku: 'YF-NCG-002-S', inventory: 3 }
    ],
    sku: 'YF-NCG-001',
    inventory: 20,
    featured: true,
    isNewArrival: true,
    status: 'ACTIVE',
    details: {
      material: '100% Mulberry Silk Crepe (40mm)',
      care: 'Specialist Dry Clean Only. Cool iron on reverse with pressing cloth.',
      fit: 'True to size with bias cut allowing gentle stretch around hips. Floor grazing length for heels up to 10cm.',
      origin: 'Hand-tailored in the Paris Atelier',
      shippingInfo: 'Complimentary insured worldwide white-glove courier delivery.'
    },
    createdAt: '2026-01-15T10:00:00Z',
    updatedAt: '2026-02-10T14:30:00Z'
  },
  {
    id: 'prod-2',
    name: 'Sovereign Tailored Wool Blazer',
    slug: 'sovereign-tailored-wool-blazer',
    tagline: 'Hourglass peaked-lapel jacket with antique gold button accents',
    description: 'Precision-tailored from superfine virgin wool with a structured internal canvas. Features accentuated waist shaping, sharp pagode shoulders, and bespoke hand-cast antique gold buttons.',
    price: 1950,
    category: 'READY TO WEAR',
    collectionId: 'col-midnight-bloom',
    collectionName: 'MIDNIGHT BLOOM',
    images: [
      'https://images.unsplash.com/photo-1548624149-f9b1859aa9d0?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Midnight Ink', hex: '#16151A' },
      { name: 'Stone Taupe', hex: '#8D857D' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: [
      { id: 'v-2-1', size: 'XS', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-STB-001-XS', inventory: 3 },
      { id: 'v-2-2', size: 'S', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-STB-001-S', inventory: 7 },
      { id: 'v-2-3', size: 'M', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-STB-001-M', inventory: 4 },
      { id: 'v-2-4', size: 'L', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-STB-001-L', inventory: 3 }
    ],
    sku: 'YF-STB-001',
    inventory: 17,
    featured: true,
    isNewArrival: true,
    status: 'ACTIVE',
    details: {
      material: '100% Super 140s Virgin Wool; Lining: 100% Cupro Silk',
      care: 'Specialist Dry Clean Only.',
      fit: 'Sculpted fit with defined waist. If between sizes, recommend taking one size up.',
      origin: 'Constructed by master tailors in Milan',
      shippingInfo: 'Includes signature garment bag and cedar preservation hanger.'
    },
    createdAt: '2026-01-20T08:00:00Z',
    updatedAt: '2026-02-14T09:15:00Z'
  },
  {
    id: 'prod-3',
    name: 'Aura Pleated Silk Column Dress',
    slug: 'aura-pleated-silk-column-dress',
    tagline: 'Artisanal sunray pleating with asymmetric one-shoulder capelet',
    description: 'An architectural triumph featuring permanent sunburst pleating across featherweight silk chiffon. The asymmetric capelet catches air with every stride, evoking effortless contemporary majesty.',
    price: 3400,
    category: 'DRESSES',
    collectionId: 'col-desert-silk',
    collectionName: 'DESERT SILK',
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Dusty Mauve', hex: '#A77A83' },
      { name: 'Porcelain', hex: '#F6F1EA' },
      { name: 'Antique Gold', hex: '#B89A62' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    variants: [
      { id: 'v-3-1', size: 'XS', color: 'Dusty Mauve', colorHex: '#A77A83', sku: 'YF-APS-001-XS', inventory: 2 },
      { id: 'v-3-2', size: 'S', color: 'Dusty Mauve', colorHex: '#A77A83', sku: 'YF-APS-001-S', inventory: 4 },
      { id: 'v-3-3', size: 'M', color: 'Dusty Mauve', colorHex: '#A77A83', sku: 'YF-APS-001-M', inventory: 3 }
    ],
    sku: 'YF-APS-001',
    inventory: 9,
    featured: true,
    isNewArrival: false,
    status: 'ACTIVE',
    details: {
      material: '100% Silk Chiffon; Habotai Silk Slip Included',
      care: 'Delicate Specialist Dry Clean only.',
      fit: 'Fluid straight silhouette draped over an inner corseted bustier.',
      origin: 'Hand-pleated in Paris',
      shippingInfo: 'Ships within 48 hours via express courier.'
    },
    createdAt: '2026-02-01T12:00:00Z',
    updatedAt: '2026-02-18T16:00:00Z'
  },
  {
    id: 'prod-4',
    name: 'The Mirage Sculpted Corset Top',
    slug: 'mirage-sculpted-corset-top',
    tagline: 'Internal boned architecture in heavy matte duchess satin',
    description: 'Engineered with 18 internal spring-steel boning channels and a soft sweetheart neckline. Styled effortlessly with tailored trousers or the matching silk maxiskirt.',
    price: 1250,
    category: 'SIGNATURE PIECES',
    collectionId: 'col-midnight-bloom',
    collectionName: 'MIDNIGHT BLOOM',
    images: [
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Midnight Ink', hex: '#16151A' },
      { name: 'Mulberry Wine', hex: '#542C3A' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    variants: [
      { id: 'v-4-1', size: 'XS', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-MSC-001-XS', inventory: 5 },
      { id: 'v-4-2', size: 'S', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-MSC-001-S', inventory: 8 },
      { id: 'v-4-3', size: 'M', color: 'Midnight Ink', colorHex: '#16151A', sku: 'YF-MSC-001-M', inventory: 6 }
    ],
    sku: 'YF-MSC-001',
    inventory: 19,
    featured: true,
    isNewArrival: true,
    status: 'ACTIVE',
    details: {
      material: '100% Silk Duchess Satin; Silk Cotton Twill Lining',
      care: 'Dry Clean Only.',
      fit: 'Couture cinch fit. Refer to bust and waist measurements in Size Guide.',
      origin: 'London Atelier',
      shippingInfo: 'Shipped in custom luxury presentation box.'
    },
    createdAt: '2026-02-05T09:00:00Z',
    updatedAt: '2026-02-20T11:00:00Z'
  },
  {
    id: 'prod-5',
    name: 'Palazzo High-Waisted Silk Trouser',
    slug: 'palazzo-high-waisted-silk-trouser',
    tagline: 'Wide-leg flowing cut with pressed front pleats',
    description: 'Impeccably cut from heavyweight sand-washed silk with deep side slant pockets and an elongated wide-leg hem that puddles elegantly over heels.',
    price: 1100,
    category: 'READY TO WEAR',
    collectionId: 'col-desert-silk',
    collectionName: 'DESERT SILK',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Stone Taupe', hex: '#8D857D' },
      { name: 'Porcelain', hex: '#F6F1EA' },
      { name: 'Midnight Ink', hex: '#16151A' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: [
      { id: 'v-5-1', size: 'XS', color: 'Stone Taupe', colorHex: '#8D857D', sku: 'YF-PST-001-XS', inventory: 3 },
      { id: 'v-5-2', size: 'S', color: 'Stone Taupe', colorHex: '#8D857D', sku: 'YF-PST-001-S', inventory: 6 },
      { id: 'v-5-3', size: 'M', color: 'Stone Taupe', colorHex: '#8D857D', sku: 'YF-PST-001-M', inventory: 5 }
    ],
    sku: 'YF-PST-001',
    inventory: 14,
    featured: false,
    isNewArrival: false,
    status: 'ACTIVE',
    details: {
      material: '100% Sandwashed Mulberry Silk',
      care: 'Dry Clean or gentle hand soak with pH-neutral detergent.',
      fit: 'High rise. Inseam 86cm with generous hem allowance for bespoke tailoring.',
      origin: 'Crafted in Italy',
      shippingInfo: 'Standard insured delivery.'
    },
    createdAt: '2026-01-25T14:00:00Z',
    updatedAt: '2026-02-12T10:00:00Z'
  },
  {
    id: 'prod-6',
    name: 'Nocturne Velvet Trench Cape',
    slug: 'nocturne-velvet-trench-cape',
    tagline: 'Sculpted shoulder outerwear in deep mulberry silk velvet',
    description: 'A breathtaking outerwear statement combining the crisp structure of a military trench with the fluid drama of a ceremonial cape. Accented with brass hardware and silk jacquard lining.',
    price: 3800,
    category: 'SIGNATURE PIECES',
    collectionId: 'col-after-the-rose',
    collectionName: 'AFTER THE ROSE',
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Mulberry Wine', hex: '#542C3A' },
      { name: 'Midnight Ink', hex: '#16151A' }
    ],
    sizes: ['S', 'M', 'L'],
    variants: [
      { id: 'v-6-1', size: 'S', color: 'Mulberry Wine', colorHex: '#542C3A', sku: 'YF-NVT-001-S', inventory: 2 },
      { id: 'v-6-2', size: 'M', color: 'Mulberry Wine', colorHex: '#542C3A', sku: 'YF-NVT-001-M', inventory: 3 }
    ],
    sku: 'YF-NVT-001',
    inventory: 5,
    featured: true,
    isNewArrival: false,
    status: 'ACTIVE',
    details: {
      material: '18% Silk, 82% Rayon Crushed Velvet; Lining: 100% Silk Twill',
      care: 'Specialist Dry Clean Only. Never iron directly; steam gently.',
      fit: 'Relaxed tailored silhouette with dramatic sleeve slit openings.',
      origin: 'Paris Atelier Limited Production',
      shippingInfo: 'Numbered atelier certificate included.'
    },
    createdAt: '2026-02-10T11:00:00Z',
    updatedAt: '2026-02-22T15:00:00Z'
  },
  {
    id: 'prod-7',
    name: 'Astral Gilded Minaudière Clutch',
    slug: 'astral-gilded-minaudiere-clutch',
    tagline: 'Hand-hammered brass evening clutch with cabochon stone clasp',
    description: 'Sculpted by master metalsmiths, this sculptural evening accessory evokes an ancient celestial relic. Interior lined in dusty mauve nappa leather with a detachable woven gold chain strap.',
    price: 1450,
    category: 'ACCESSORIES',
    collectionId: 'col-midnight-bloom',
    collectionName: 'MIDNIGHT BLOOM',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Antique Gold', hex: '#B89A62' }
    ],
    sizes: ['ONE SIZE'],
    variants: [
      { id: 'v-7-1', size: 'ONE SIZE', color: 'Antique Gold', colorHex: '#B89A62', sku: 'YF-AGM-001', inventory: 8 }
    ],
    sku: 'YF-AGM-001',
    inventory: 8,
    featured: false,
    isNewArrival: true,
    status: 'ACTIVE',
    details: {
      material: '100% Solid Brass with 18k Satin Gold Finish; Italian Lambskin Interior',
      care: 'Buff gently with microfiber cloth. Store in provided velvet pouch.',
      fit: 'Dimensions: 19cm x 11cm x 5.5cm. Accommodates smartphones up to 6.7 inches.',
      origin: 'Handcrafted in Florence',
      shippingInfo: 'Vaulted protective dispatch.'
    },
    createdAt: '2026-02-12T13:00:00Z',
    updatedAt: '2026-02-23T09:00:00Z'
  },
  {
    id: 'prod-8',
    name: 'Solstice Silk Georgette Kaftan',
    slug: 'solstice-silk-georgette-kaftan',
    tagline: 'Semi-sheer fluid silhouette with delicate metallic cord embroidery',
    description: 'An ode to Middle Eastern elegance and modern resort leisure. Features hand-applied gold thread embroidery along the neckline and cuffs with a detachable tasseled sash.',
    price: 2150,
    category: 'DRESSES',
    collectionId: 'col-desert-silk',
    collectionName: 'DESERT SILK',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Porcelain', hex: '#F6F1EA' },
      { name: 'Antique Gold', hex: '#B89A62' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    variants: [
      { id: 'v-8-1', size: 'S', color: 'Porcelain', colorHex: '#F6F1EA', sku: 'YF-SSG-001-S', inventory: 4 },
      { id: 'v-8-2', size: 'M', color: 'Porcelain', colorHex: '#F6F1EA', sku: 'YF-SSG-001-M', inventory: 5 }
    ],
    sku: 'YF-SSG-001',
    inventory: 9,
    featured: false,
    isNewArrival: false,
    status: 'ACTIVE',
    details: {
      material: '100% Silk Georgette; 24k Gold Infused Threading',
      care: 'Specialist Dry Clean Only.',
      fit: 'Fluid relaxed fit designed for effortless draping.',
      origin: 'Atelier Handmade',
      shippingInfo: 'Express worldwide shipping.'
    },
    createdAt: '2026-02-14T10:00:00Z',
    updatedAt: '2026-02-24T12:00:00Z'
  },
  {
    id: 'prod-9',
    name: 'Empress Pearl-Embellished Silk Robe',
    slug: 'empress-pearl-embellished-silk-robe',
    tagline: 'Bespoke bridal and lounging coat with freshwater seed pearls',
    description: 'Hundreds of individually hand-sewn freshwater seed pearls adorn the shawl collar and kimono sleeves of this heavy silk satin robe. Perfect for bridal morning preparations and VIP salon lounges.',
    price: 3100,
    category: 'NEW ARRIVALS',
    collectionId: 'col-after-the-rose',
    collectionName: 'AFTER THE ROSE',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Porcelain', hex: '#F6F1EA' }
    ],
    sizes: ['XS/S', 'M/L'],
    variants: [
      { id: 'v-9-1', size: 'XS/S', color: 'Porcelain', colorHex: '#F6F1EA', sku: 'YF-EPR-001-S', inventory: 3 },
      { id: 'v-9-2', size: 'M/L', color: 'Porcelain', colorHex: '#F6F1EA', sku: 'YF-EPR-001-M', inventory: 3 }
    ],
    sku: 'YF-EPR-001',
    inventory: 6,
    featured: true,
    isNewArrival: true,
    status: 'ACTIVE',
    details: {
      material: '100% 30mm Mulberry Silk Satin; Genuine Grade-A Freshwater Seed Pearls',
      care: 'Specialist Atelier Hand-Cleaning Only.',
      fit: 'Generous wrap silhouette with wide silk sash belt.',
      origin: 'Hand-beaded over 45 hours in the Atelier',
      shippingInfo: 'Includes bespoke heirloom storage chest.'
    },
    createdAt: '2026-02-18T10:00:00Z',
    updatedAt: '2026-02-24T18:00:00Z'
  },
  {
    id: 'prod-10',
    name: 'Seraphina Sculpted Silk Corset Gown',
    slug: 'seraphina-sculpted-silk-corset-gown',
    tagline: 'Dramatic fluted mermaid silhouette with hand-draped godets',
    description: 'An undeniable red carpet centerpiece. Featuring exposed sheer corset stays, hand-draped mulberry silk faille across the hips, and cascading flared floor tiers.',
    price: 4900,
    compareAtPrice: 5400,
    category: 'EVENING WEAR',
    collectionId: 'col-after-the-rose',
    collectionName: 'AFTER THE ROSE',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Mulberry Wine', hex: '#542C3A' },
      { name: 'Midnight Ink', hex: '#16151A' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    variants: [
      { id: 'v-10-1', size: 'XS', color: 'Mulberry Wine', colorHex: '#542C3A', sku: 'YF-SSG-002-XS', inventory: 2 },
      { id: 'v-10-2', size: 'S', color: 'Mulberry Wine', colorHex: '#542C3A', sku: 'YF-SSG-002-S', inventory: 3 },
      { id: 'v-10-3', size: 'M', color: 'Mulberry Wine', colorHex: '#542C3A', sku: 'YF-SSG-002-M', inventory: 2 }
    ],
    sku: 'YF-SSG-002',
    inventory: 7,
    featured: true,
    isNewArrival: false,
    status: 'ACTIVE',
    details: {
      material: '100% Silk Faille and French Illusion Tulle',
      care: 'Strictly Specialist Dry Clean Only.',
      fit: 'Meticulously structured corset with back lacing and concealed zipper.',
      origin: 'Bespoke Atelier Craftsmanship',
      shippingInfo: 'White-glove courier delivery with garment press service option.'
    },
    createdAt: '2026-02-20T08:00:00Z',
    updatedAt: '2026-02-25T11:00:00Z'
  }
];

export const INITIAL_JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'jp-1',
    title: 'The Poetics of Shadow: Behind the Midnight Bloom Collection',
    slug: 'the-poetics-of-shadow-midnight-bloom',
    category: 'Atelier',
    author: 'Yasmeen Farhan Maison',
    publishedDate: 'February 18, 2026',
    readingTime: '5 min read',
    heroImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
    excerpt: 'How nocturnal botanical forms, deep mineral dyes, and architectural draping techniques converged to shape our Spring/Summer 2026 signature collection.',
    content: [
      'In the quiet hours before dawn, when light has not yet fractured into colour, silhouettes reveal their truest purity. For Spring/Summer 2026, the Maison turned inward toward the mysterious poetry of night-blooming flora—rare species that open only beneath the moonlight.',
      'Our journey began in the fabric mills of Como and the embroidery ateliers of Paris, sourcing heavy 40-millimetre silk crepes that possess both liquid movement and sculpted weight.',
      'We wanted to move beyond the traditional decorative floral. Instead of prints, we explored structural shadows: folded pleats that catch light like overlapping petals, asymmetric hems that cascade like midnight waterfalls, and internal corsetry that honors the female form while allowing unencumbered breath.'
    ],
    quote: 'True luxury is never loud; it whispers in the precise drape of a seam and the quiet confidence of the woman who wears it.',
    featured: true,
    status: 'PUBLISHED',
    tags: ['Couture', 'Midnight Bloom', 'Silk Craft', 'Spring 2026']
  },
  {
    id: 'jp-2',
    title: 'Modern Couture: The Intersection of Heritage Tailoring and Contemporary Form',
    slug: 'modern-couture-heritage-tailoring',
    category: 'Craft',
    author: 'Fashion & Atelier Desk',
    publishedDate: 'February 10, 2026',
    readingTime: '7 min read',
    heroImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
    excerpt: 'An inside look into the 60-hour hand-construction process behind each structured jacket and bias-cut evening silhouette.',
    content: [
      'At Yasmeen Farhan, we reject the disposable cadence of fast cycles in favor of slow, deliberate craftsmanship. Every jacket we construct begins with a floating horsehair canvas chest piece—a time-honored tailoring technique that molds to the client’s contours over time.',
      'Our master pattern cutters spend weeks calibrating millimeter-level balances between pagode shoulder crowns, pinched waist arches, and clean sleeve drapery.',
      'When you touch a garment born of this process, you feel the soul of human hands. In a world saturated by synthetic ubiquity, the hand-finished lapel and the French seam remain irreplaceable markers of authentic luxury.'
    ],
    featured: false,
    status: 'PUBLISHED',
    tags: ['Tailoring', 'Handmade', 'Paris Atelier', 'Luxury']
  },
  {
    id: 'jp-3',
    title: 'The Art of the Bridal Consultation: Creating a Once-in-a-Lifetime Silhouette',
    slug: 'art-of-bridal-consultation',
    category: 'Inspiration',
    author: 'Yasmeen Farhan Bridal Suite',
    publishedDate: 'January 28, 2026',
    readingTime: '4 min read',
    heroImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
    excerpt: 'From private sketch sessions to the final pearl placement: how bespoke bridal appointments at Yasmeen Farhan celebrate individual elegance.',
    content: [
      'A bespoke bridal gown is more than a garment; it is an emotional archive. When a bride enters our salon, the conversation begins not with catalogs, but with her story, her posture, and the emotional resonance she wishes to evoke on her day.',
      'Through three personalized fittings, we hand-sculpt French lace, position seed pearls by hand, and adjust internal boning to ensure that posture, comfort, and breathtaking beauty exist in total harmony.'
    ],
    featured: false,
    status: 'PUBLISHED',
    tags: ['Bridal', 'Bespoke', 'Private Salon', 'Appointments']
  }
];

export const INITIAL_INQUIRIES: CustomerInquiry[] = [
  {
    id: 'inq-101',
    referenceNumber: 'YF-2026-000123',
    fullName: 'Lady Eleanor Vance',
    email: 'eleanor.vance@example.com',
    phone: '+44 20 7946 0912',
    inquiryType: 'Custom Design',
    subject: 'Bespoke Gala Gown Consultation for Venice Biennale',
    message: 'I am seeking a bespoke silk velvet gown for an upcoming gala during the Biennale in Venice. Would love to discuss silhouette options based on the Nocturne Cape aesthetic with your Paris atelier.',
    preferredContact: 'Email',
    status: 'NEW',
    adminNotes: 'High priority VIP inquiry. Check atelier calendar for March fitting slots.',
    createdAt: '2026-02-24T14:20:00Z',
    updatedAt: '2026-02-24T14:20:00Z',
    emailNotificationSent: true
  },
  {
    id: 'inq-102',
    referenceNumber: 'YF-2026-000124',
    fullName: 'Sophia Al-Maktoum',
    email: 'sophia.m@example.com',
    phone: '+971 50 123 4567',
    inquiryType: 'Private Appointment',
    subject: 'VIP Styling Session in Dubai Salon',
    message: 'Requesting a private view of the Midnight Bloom collection for 3 guests in the Dubai private salon next Thursday.',
    preferredContact: 'WhatsApp',
    status: 'IN_PROGRESS',
    adminNotes: 'Contacted stylist to reserve salon 2 on Thursday 4pm.',
    createdAt: '2026-02-23T11:05:00Z',
    updatedAt: '2026-02-23T16:40:00Z',
    emailNotificationSent: true
  },
  {
    id: 'inq-103',
    referenceNumber: 'YF-2026-000125',
    fullName: 'Camille Laurent',
    email: 'c.laurent@vogue-paris-press.fr',
    phone: '+33 1 42 68 55 00',
    inquiryType: 'Press',
    subject: 'Editorial Sample Pull Request — April Issue Shoot',
    message: 'We would love to feature the Sovereign Tailored Blazer and Noir Cascade Gown in our upcoming cover story photographed in Saint-Germain.',
    preferredContact: 'Email',
    status: 'REPLIED',
    adminNotes: 'Sample pull approved by PR. Dispatched courier with tracking YF-EXP-88.',
    createdAt: '2026-02-21T09:30:00Z',
    updatedAt: '2026-02-22T10:15:00Z',
    emailNotificationSent: true
  },
  {
    id: 'inq-104',
    referenceNumber: 'YF-2026-000126',
    fullName: 'Amira Benali',
    email: 'amira.benali@example.com',
    phone: '+1 212 555 0199',
    inquiryType: 'Product Inquiry',
    subject: 'Sizing inquiry regarding Noir Cascade Gown',
    message: 'Could you advise on the bust measurement for size S vs M? I am 174cm tall with a 34C bust.',
    preferredContact: 'Email',
    status: 'NEW',
    adminNotes: '',
    createdAt: '2026-02-25T03:10:00Z',
    updatedAt: '2026-02-25T03:10:00Z',
    emailNotificationSent: true
  }
];

export const INITIAL_APPOINTMENTS: AppointmentRequest[] = [
  {
    id: 'apt-1',
    referenceNumber: 'YF-APT-2026-042',
    fullName: 'Dr. Evelyn Montgomery',
    email: 'evelyn.montgomery@example.com',
    phone: '+1 415 555 2671',
    appointmentType: 'PRIVATE STYLING',
    preferredDate: '2026-03-05',
    preferredTime: '15:00',
    location: 'London Showroom',
    message: 'Looking to curate a wardrobe for an international keynote lecture series.',
    status: 'CONFIRMED',
    adminNotes: 'Client prefers champagne and tea service upon arrival.',
    createdAt: '2026-02-22T16:00:00Z'
  },
  {
    id: 'apt-2',
    referenceNumber: 'YF-APT-2026-043',
    fullName: 'Nour Al-Sabah',
    email: 'nour.sabah@example.com',
    phone: '+965 99 123 456',
    appointmentType: 'BRIDAL CONSULTATION',
    preferredDate: '2026-03-12',
    preferredTime: '11:00',
    location: 'Dubai Private Salon',
    message: 'Bridal consultation for Autumn 2026 wedding ceremony in Como.',
    status: 'PENDING',
    adminNotes: 'Prepare moodboards for Empress Silk Robe and customized Seraphina silhouette.',
    createdAt: '2026-02-24T18:30:00Z'
  }
];

export const INITIAL_USER_PROFILE: UserProfile = {
  id: 'usr-vip-001',
  email: 'client@yasmeenfarhan.com',
  name: 'Madame Aurelia Sterling',
  phone: '+44 7700 900077',
  role: 'CUSTOMER',
  savedAddresses: [
    {
      firstName: 'Aurelia',
      lastName: 'Sterling',
      email: 'client@yasmeenfarhan.com',
      phone: '+44 7700 900077',
      addressLine1: '14 Cadogan Square',
      city: 'London',
      state: 'Greater London',
      postalCode: 'SW1X 0JU',
      country: 'United Kingdom'
    }
  ],
  createdAt: '2025-11-12T10:00:00Z'
};
