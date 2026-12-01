import { money, store } from './config';

export { money, store };

export type Condition = 'Good' | 'Excellent' | 'Like new';
export type ProductFilter = 'All laptops' | 'Apple' | 'Windows' | typeof budgetFilter | 'Saved';
export const budgetFilter = 'Under ₹40,000' as const;

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  model: string;
  brand: string;
  category: 'Apple' | 'Windows';
  year: string;
  image: string;
  price: number;
  originalPrice: number;
  priceReference: string;
  chipShort: string;
  memory: number[];
  storage: number[];
  weight: string;
  badge: string;
  description: string;
  specs: Spec[];
  source: { label: string; url: string };
}

export interface Configuration {
  condition: Condition;
  memory: number;
  storage: number;
}

export interface CartItem extends Configuration {
  id: string;
  productId: string;
  quantity: number;
}

/**
 * Hardware data below reflects the original manufacturer specifications for
 * each model. Each product carries a link to the reference used, so listings
 * can be re-checked before a live launch.
 */
export const products: Product[] = [
  {
    id: 'macbook-air-m1',
    name: 'MacBook Air 13"',
    model: 'A2337 (MacBookAir10,1)',
    brand: 'Apple',
    category: 'Apple',
    year: 'Late 2020',
    image: '/images/macbook-air.jpg',
    price: 42999,
    originalPrice: 99900,
    priceReference: 'India launch price ₹99,900 (Nov 2020)',
    chipShort: 'Apple M1',
    memory: [8, 16],
    storage: [256, 512],
    weight: '1.29 kg',
    badge: 'The everyday favourite',
    description: 'Big ideas. Beautifully light. The fanless M1 MacBook Air stays silent under load, runs cool, and lasts most people a full working day and then some.',
    specs: [
      { label: 'Processor', value: 'Apple M1, 8-core CPU (4 performance + 4 efficiency), 5 nm' },
      { label: 'Graphics', value: 'Integrated Apple GPU (7- or 8-core), 16-core Neural Engine' },
      { label: 'Display', value: '13.3-inch Retina IPS, 2560 × 1600 at 227 ppi, 400 nits, True Tone' },
      { label: 'Memory', value: '8GB unified memory, configurable to 16GB (not upgradeable later)' },
      { label: 'Storage', value: '256GB or 512GB SSD' },
      { label: 'Battery', value: '49.9 Wh — up to 15 hrs wireless web, up to 18 hrs video playback' },
      { label: 'Ports', value: '2 × Thunderbolt 3 / USB 4 (USB-C), 3.5mm headphone jack' },
      { label: 'Wireless', value: 'Wi-Fi 6 (802.11ax), Bluetooth 5' },
      { label: 'Camera & audio', value: '720p FaceTime HD camera, stereo speakers, three-mic array' },
      { label: 'Size & weight', value: '30.41 × 21.24 × 0.41–1.61 cm, 1.29 kg (2.8 lb)' },
      { label: 'Charger', value: '30W USB-C power adapter' },
      { label: 'Introduced', value: 'November 2020' },
    ],
    source: { label: 'Apple MacBook Air (M1, 2020) specifications', url: 'https://everymac.com/systems/apple/macbook-air/specs/macbook-air-m1-8-core-8-core-gpu-13-retina-display-2020-specs.html' },
  },
  {
    id: 'thinkpad-x1',
    name: 'ThinkPad X1 Carbon',
    model: 'Gen 9 (2021)',
    brand: 'Lenovo',
    category: 'Windows',
    year: '2021',
    image: '/images/thinkpad.jpg',
    price: 34999,
    originalPrice: 116450,
    priceReference: 'India listed price ₹1,16,450 for the i5 / 8GB / 256GB configuration',
    chipShort: 'Core i5, 11th gen',
    memory: [16],
    storage: [256, 512],
    weight: 'from 1.13 kg',
    badge: 'All business. Less spend.',
    description: 'A workday workhorse, without the weight. Intel Evo certification, a 16:10 business display, and the keyboard ThinkPads are known for — with 16GB of memory for serious multitasking.',
    specs: [
      { label: 'Processor', value: 'Intel Core i5-1135G7 or i7-1165G7, 11th gen Tiger Lake, Intel Evo' },
      { label: 'Graphics', value: 'Intel Iris Xe integrated graphics' },
      { label: 'Display', value: '14-inch WUXGA 1920 × 1200 IPS, 16:10, 400 nits (4K UHD+ 3840 × 2400 option)' },
      { label: 'Memory', value: '16GB LPDDR4x-4266 (soldered; 32GB configuration available)' },
      { label: 'Storage', value: '256GB or 512GB M.2 PCIe NVMe SSD' },
      { label: 'Battery', value: '57Wh, rapid charge (around 80% in one hour)' },
      { label: 'Ports', value: '2 × Thunderbolt 4, 2 × USB-A 3.2 Gen 1, HDMI 2.0, 3.5mm combo jack' },
      { label: 'Wireless', value: 'Intel Wi-Fi 6 AX201, Bluetooth 5.1' },
      { label: 'Input', value: 'Spill-resistant backlit keyboard, TrackPoint, glass multi-touch touchpad' },
      { label: 'Camera', value: '720p HD webcam with physical privacy shutter' },
      { label: 'Build', value: 'Carbon-fibre top, magnesium-alloy bottom, 315 × 221.6 × 14.9 mm, from 1.13 kg' },
      { label: 'Released', value: '2021' },
    ],
    source: { label: 'Lenovo ThinkPad X1 Carbon Gen 9 specifications', url: 'https://laptopmedia.com/review/lenovo-thinkpad-x1-carbon-9th-gen/' },
  },
  {
    id: 'dell-xps-13',
    name: 'Dell XPS 13',
    model: '9310',
    brand: 'Dell',
    category: 'Windows',
    year: 'Late 2020',
    image: '/images/dell-xps.jpg',
    price: 44999,
    originalPrice: 150990,
    priceReference: 'India launch price ₹1,50,990 (Dec 2020)',
    chipShort: 'Core i5, 11th gen',
    memory: [8, 16],
    storage: [256, 512],
    weight: '1.2 kg',
    badge: 'Small size. Big possibilities.',
    description: 'More room for what inspires you. A 16:10 InfinityEdge display in a 1.2 kg chassis, with Thunderbolt 4 on both sides and a 52Wh battery for a full day away from a socket.',
    specs: [
      { label: 'Processor', value: 'Intel Core i5-1135G7 (up to i7-1185G7), 11th gen, Intel Evo certified' },
      { label: 'Graphics', value: 'Intel Iris Xe integrated graphics' },
      { label: 'Display', value: '13.4-inch FHD+ 1920 × 1200 InfinityEdge, 16:10, 500 nits, anti-glare' },
      { label: 'Memory', value: '8GB LPDDR4x at 4267MHz (16GB and 32GB configurations offered)' },
      { label: 'Storage', value: '256GB or 512GB M.2 PCIe NVMe SSD, microSD card slot' },
      { label: 'Battery', value: '52Wh, 4-cell — up to around 14 hrs of video on the FHD+ panel' },
      { label: 'Ports', value: '2 × USB-C with Thunderbolt 4, microSD reader, 3.5mm combo jack' },
      { label: 'Wireless', value: 'Killer Wi-Fi 6 AX1650, Bluetooth 5.1' },
      { label: 'Camera & audio', value: '720p HD camera, dual-array microphones, 2 × 2.5W stereo speakers' },
      { label: 'Size & weight', value: '295.7 × 198.7 × 14.8 mm, 1.2 kg (2.64 lb)' },
      { label: 'Charger', value: '45W USB-C power adapter' },
      { label: 'Released', value: 'Late 2020' },
    ],
    source: { label: 'Dell XPS 13 9310 specifications', url: 'https://laptopmedia.com/review/dell-xps-13-9310-review-they-have-never-been-so-far-behind-apple/' },
  },
];

export const conditionDescriptions: Record<Condition, string> = {
  Good: 'A few visible signs of a previous chapter. Fully tested, fully capable, and ready for yours.',
  Excellent: 'Only light signs of use, visible up close. Beautifully clean, with everything working just as it should.',
  'Like new': "An almost-flawless finish with no visible marks at arm's length. A fresh start in every sense.",
};

const conditionAdjustment: Record<Condition, number> = { Good: -3000, Excellent: 0, 'Like new': 3000 };
const memoryUpgrade = 4000;
const storageUpgrade = 2500;

export function configuredPrice(product: Product, configuration: Configuration): number {
  return product.price + conditionAdjustment[configuration.condition]
    + (configuration.memory > product.memory[0] ? memoryUpgrade : 0)
    + (configuration.storage > product.storage[0] ? storageUpgrade : 0);
}

export function loadCart(): CartItem[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem('lactus-bag') || '[]');
    if (!Array.isArray(stored)) return [];
    // Revalidate saved configurations against the catalog, never trusting stored prices.
    return stored.filter((entry): entry is CartItem => {
      if (!entry || typeof entry !== 'object') return false;
      const product = products.find((item) => item.id === entry.productId);
      return Boolean(product && typeof entry.id === 'string'
        && ['Good', 'Excellent', 'Like new'].includes(entry.condition)
        && product.memory.includes(entry.memory) && product.storage.includes(entry.storage)
        && Number.isInteger(entry.quantity) && entry.quantity >= 1 && entry.quantity <= 5);
    });
  } catch { return []; }
}

export function loadSaved(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem('lactus-saved') || '[]');
    return Array.isArray(stored) ? stored.filter((id): id is string => products.some((product) => product.id === id)) : [];
  } catch { return []; }
}

export const faqs = [
  { question: 'What does "refurbished" actually mean?', answer: `A great laptop, ready for another chapter. Every ${store.name} laptop is inspected, securely data-wiped, repaired where needed, and put through 40 hardware and software checks. It arrives cleaned, updated, and ready to make your own.` },
  { question: 'Will my laptop look and work like new?', answer: 'Every condition grade meets the same performance standard. "Like new" is almost flawless, "Excellent" has only light signs of use, and "Good" may have visible cosmetic marks. We test every battery for at least 80% of its original capacity. The only difference is the finish, not the care.' },
  { question: 'How do I pay, and is it safe?', answer: `You pay ${store.founder.name} directly — by UPI or through the secure payment link shown at checkout. Nothing is charged automatically: you confirm the amount yourself in your own payment app, and your order is confirmed personally once payment is received. We never ask for your card details, UPI PIN, or passwords on this website.` },
  { question: 'What is included with my laptop?', answer: `Your laptop comes with a compatible safety-tested charger, a fresh operating system, a 12-month hardware warranty, and ${store.region.shippingNote.toLowerCase()}. No previous owner data, no unnecessary software, and no surprise add-ons.` },
  { question: 'What if it is not quite right for me?', answer: 'You have 7 days from delivery to decide. If the laptop is not the right fit, contact us to arrange a return. Keep the laptop and included accessories in their received condition, remove your accounts, and back up your files before sending it back.' },
  { question: 'How does the 12-month warranty work?', answer: 'Your warranty starts on delivery and covers hardware defects under normal use. We diagnose the issue and arrange a repair or replacement where appropriate. Accidental damage, liquid damage, and normal battery wear are not covered.' },
  { question: 'When will my laptop arrive?', answer: `Orders are prepared in 1–2 working days and normally delivered within 3–6 working days, depending on your PIN code. You receive tracking as soon as your laptop is dispatched. ${store.name} ships within India.` },
];

export const qualityChecks = [
  { title: 'Performance & thermals', checks: ['Processor stress test', 'Memory diagnostic', 'SSD health', 'Read and write speeds', 'Cooling fan', 'Temperature under load', 'Sleep and wake', 'Startup performance'] },
  { title: 'Battery & power', checks: ['At least 80% battery capacity', 'Battery cycle review', 'Charging port', 'Power adapter safety', 'Unplugged runtime'] },
  { title: 'Display & camera', checks: ['Pixel inspection', 'Backlight uniformity', 'Brightness range', 'Hinge movement', 'Webcam image', 'Display connection'] },
  { title: 'Keyboard & trackpad', checks: ['Every key tested', 'Keyboard backlight', 'Trackpad tracking', 'Trackpad clicks', 'Multi-touch gestures', 'Palm rest inspection'] },
  { title: 'Connections & audio', checks: ['Wi-Fi connection', 'Bluetooth connection', 'USB data transfer', 'External display output', 'Headphone connection', 'Speaker playback', 'Microphone recording'] },
  { title: 'Finish & fresh start', checks: ['Chassis inspection', 'Cosmetic grading', 'Secure data wipe', 'Fresh operating system', 'Latest supported updates', 'Activation check', 'Deep cleaning', 'Final quality sign-off'] },
];
