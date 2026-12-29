import type {
  CustomerReview,
  FaqItem,
  FlavorCategory,
  PackSize,
  ProductFlavor,
  StockistLocation,
} from '../types';

export const FREE_SHIPPING_THRESHOLD = 299;
export const FLAT_SHIPPING_FEE = 40;
export const SUBSCRIBE_DISCOUNT_RATE = 0.15;

export const PACK_SIZE_META: Record<
  PackSize,
  { label: string; shortLabel: string; volume: string; unitPrice: number }
> = {
  'small-250ml': {
    label: 'Small Bottle (250 ml)',
    shortLabel: '250 ml',
    volume: '250 ml',
    unitPrice: 30,
  },
  'large-300ml': {
    label: 'Large Bottle (300 ml)',
    shortLabel: '300 ml',
    volume: '300 ml',
    unitPrice: 50,
  },
};

export const PROMO_CODES: Record<string, { rate: number; label: string }> = {
  TEJU10: { rate: 0.1, label: '10% off welcome discount' },
  CRISP15: { rate: 0.15, label: '15% off seasonal code' },
};

export const CRAFT_INGREDIENTS_IMAGE =
  '/src/assets/images/teju_mango_orange_ingredients_1798551417271.jpg';

export const FLAVOR_CATEGORIES: { id: FlavorCategory; label: string }[] = [
  { id: 'all', label: 'All Flavors' },
  { id: 'tropical', label: 'Mango' },
  { id: 'citrus', label: 'Orange' },
];

export const FLAVORS: ProductFlavor[] = [
  {
    id: 'mango',
    name: 'Teju Mango',
    shortName: 'Mango',
    category: 'tropical',
    categoryLabel: 'Tropical',
    tagline: 'Ripe golden mango pulp with crisp mineral sparkle.',
    description:
      'Made with real sun-ripened Alphonso mango puree, filtered sparkling water, and a clean citrus finish. Smooth fruit depth without heavy syrup or artificial mango essence.',
    tastingNotes: ['Ripe Alphonso mango', 'Honeyed aroma', 'Crisp sparkling finish'],
    image: '/src/assets/images/teju_mango_bottle_1798551417196.jpg',
    accentHex: '#C98A1C',
    surfaceTint: '#F4EFE4',
    calories250: 85,
    calories300: 102,
    sugarGrams250: 14,
    sugarGrams300: 17,
    caffeineMg: 0,
    fizzLevel: 4,
    sweetnessLevel: 3,
    priceSmall: 30,
    priceLarge: 50,
    tag: 'Signature',
    ingredients:
      'Carbonated filtered water, Alphonso mango pulp (18%), cane sugar, lime juice concentrate, citric acid, natural mango aroma, pinch of sea salt.',
    nutritionSmall: {
      servingSize: '1 small bottle (250 ml)',
      calories: 85,
      totalFat: '0g',
      sodium: '20mg',
      totalCarb: '21g',
      dietaryFiber: '1g',
      totalSugars: '14g',
      addedSugars: '8g',
      protein: '0g',
      potassium: '95mg',
      vitaminC: '22mg (24% DV)',
    },
    nutritionLarge: {
      servingSize: '1 large bottle (300 ml)',
      calories: 102,
      totalFat: '0g',
      sodium: '24mg',
      totalCarb: '25g',
      dietaryFiber: '1.2g',
      totalSugars: '17g',
      addedSugars: '10g',
      protein: '0g',
      potassium: '115mg',
      vitaminC: '26mg (29% DV)',
    },
  },
  {
    id: 'orange',
    name: 'Teju Orange',
    shortName: 'Orange',
    category: 'citrus',
    categoryLabel: 'Citrus',
    tagline: 'Bright pressed orange zest with lively fine fizz.',
    description:
      'Sweet-tart orchard orange juice paired with cold-pressed orange peel oil and sharp sparkling bubbles. Refreshing, tangy, and cleanly balanced for hot afternoons.',
    tastingNotes: ['Fresh orange juice', 'Bright citrus peel', 'Zippy carbonation'],
    image: '/src/assets/images/teju_orange_bottle_1798551417716.jpg',
    accentHex: '#D9641E',
    surfaceTint: '#F4EBE4',
    calories250: 80,
    calories300: 96,
    sugarGrams250: 13,
    sugarGrams300: 16,
    caffeineMg: 0,
    fizzLevel: 5,
    sweetnessLevel: 3,
    priceSmall: 30,
    priceLarge: 50,
    tag: 'Classic',
    ingredients:
      'Carbonated filtered water, orange juice from concentrate (16%), cane sugar, orange peel oil extract, citric acid, ascorbic acid (vitamin C), sea salt.',
    nutritionSmall: {
      servingSize: '1 small bottle (250 ml)',
      calories: 80,
      totalFat: '0g',
      sodium: '22mg',
      totalCarb: '19g',
      dietaryFiber: '0.5g',
      totalSugars: '13g',
      addedSugars: '7g',
      protein: '0g',
      potassium: '120mg',
      vitaminC: '30mg (33% DV)',
    },
    nutritionLarge: {
      servingSize: '1 large bottle (300 ml)',
      calories: 96,
      totalFat: '0g',
      sodium: '26mg',
      totalCarb: '23g',
      dietaryFiber: '0.6g',
      totalSugars: '16g',
      addedSugars: '8g',
      protein: '0g',
      potassium: '144mg',
      vitaminC: '36mg (40% DV)',
    },
  },
];

export const CUSTOM_PACK_SLOTS = 6;

export const CUSTOM_PACK_PRESETS: {
  id: string;
  label: string;
  counts: Record<string, number>;
}[] = [
  {
    id: 'even-mix',
    label: '3 Mango + 3 Orange',
    counts: { mango: 3, orange: 3 },
  },
  {
    id: 'all-mango',
    label: 'All Mango (6)',
    counts: { mango: 6, orange: 0 },
  },
  {
    id: 'all-orange',
    label: 'All Orange (6)',
    counts: { mango: 0, orange: 6 },
  },
];

export const COMPARISON_ROWS: {
  metric: string;
  teju: string;
  conventional: string;
}[] = [
  { metric: 'Small Bottle (250 ml)', teju: '₹30', conventional: '₹20–₹40' },
  { metric: 'Large Bottle (300 ml)', teju: '₹50', conventional: '₹45–₹60' },
  { metric: 'Real Fruit Content', teju: '16–18% real fruit', conventional: '0–5% concentrate' },
  { metric: 'Sugar per 250 ml', teju: '13–14 g', conventional: '27–30 g' },
  { metric: 'Colors & Flavors', teju: 'No synthetic dyes', conventional: 'Sunset Yellow / Tartrazine' },
  { metric: 'Caffeine', teju: '0 mg (Caffeine-free)', conventional: 'Often added' },
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    quote:
      'Teju Mango actually tastes like ripe mango instead of sugary syrup. Our shop in Powerpet stocks both the 250 ml and 300 ml bottles and they sell out every evening.',
    author: 'Srinivas Rao',
    role: 'Store Owner',
    location: 'Powerpet, Eluru',
    flavorName: 'Teju Mango · 300 ml',
    rating: 5,
  },
  {
    id: 'rev-2',
    quote:
      'The ₹30 small bottle is the exact right size on a hot afternoon. Teju Orange served chilled has a crisp, zesty bite that beats regular orange sodas easily.',
    author: 'Anusha Reddy',
    role: 'Teacher',
    location: 'RR Pet, Eluru',
    flavorName: 'Teju Orange · 250 ml',
    rating: 5,
  },
  {
    id: 'rev-3',
    quote:
      'We keep a mixed 6-pack in the fridge at home—3 Mango and 3 Orange. Honest pricing, clean glass bottles, and zero heavy aftertaste.',
    author: 'Karthik Varma',
    role: 'Cafe Buyer',
    location: 'Benz Circle, Vijayawada',
    flavorName: 'Mixed 6-Pack',
    rating: 5,
  },
];

export const STOCKISTS: StockistLocation[] = [
  {
    id: 'st-1',
    name: 'Sri Lakshmi Cool Drinks',
    type: 'General Store',
    city: 'Eluru',
    neighborhood: 'Powerpet',
    address: 'Main Road, Powerpet, Eluru, AP',
    hours: 'Daily 8:00 AM – 10:00 PM',
    stockNote: 'Mango & Orange · ₹30 (250 ml) & ₹50 (300 ml)',
  },
  {
    id: 'st-2',
    name: 'Godavari Fresh Mart',
    type: 'Grocery',
    city: 'Eluru',
    neighborhood: 'RR Pet',
    address: 'Station Road, RR Pet, Eluru, AP',
    hours: 'Daily 7:30 AM – 9:30 PM',
    stockNote: 'Full range · Singles & mixed 6-packs',
  },
  {
    id: 'st-3',
    name: 'Canal View Cafe',
    type: 'Cafe',
    city: 'Eluru',
    neighborhood: 'Ashok Nagar',
    address: 'Ashok Nagar Main Rd, Eluru, AP',
    hours: 'Daily 9:00 AM – 10:00 PM',
    stockNote: 'Chilled 300 ml bottles served over ice',
  },
  {
    id: 'st-4',
    name: 'Benz Circle Provisions',
    type: 'Grocery',
    city: 'Vijayawada',
    neighborhood: 'Benz Circle',
    address: 'MG Road, Benz Circle, Vijayawada, AP',
    hours: 'Daily 8:00 AM – 10:00 PM',
    stockNote: 'Mango & Orange · 250 ml & 300 ml bottles',
  },
  {
    id: 'st-5',
    name: 'East Coast Kitchen',
    type: 'Restaurant',
    city: 'Rajahmundry',
    neighborhood: 'Danavaipeta',
    address: 'Main Road, Danavaipeta, Rajahmundry, AP',
    hours: 'Daily 11:30 AM – 10:30 PM',
    stockNote: 'Teju Mango & Teju Orange cold bottles',
  },
  {
    id: 'st-6',
    name: 'Jubilee Refreshments',
    type: 'Cafe',
    city: 'Hyderabad',
    neighborhood: 'Jubilee Hills',
    address: 'Road No. 36, Jubilee Hills, Hyderabad, TS',
    hours: 'Daily 9:00 AM – 10:30 PM',
    stockNote: 'Chilled bottles & mixed crates',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What bottle sizes and prices do you offer?',
    answer:
      'Both Teju Mango and Teju Orange come in two bottle sizes: a Small Bottle (250 ml) priced at ₹30 and a Large Bottle (300 ml) priced at ₹50.',
  },
  {
    id: 'faq-2',
    question: 'Do Teju bottles need to be refrigerated?',
    answer:
      'Unopened bottles stay fresh for 9 months stored in a cool, dry place away from direct sunlight. Chill them before serving over ice for the best mango aroma and orange fizz.',
  },
  {
    id: 'faq-3',
    question: 'How does the 6-Bottle Mix Pack work?',
    answer:
      'Choose either Small (250 ml at ₹30 each — ₹180 per 6-pack) or Large (300 ml at ₹50 each — ₹300 per 6-pack), then mix Mango and Orange in any combination that adds up to 6 bottles. Subscriptions take 15% off automatically.',
  },
  {
    id: 'faq-4',
    question: 'Are Teju Mango and Orange caffeine-free?',
    answer:
      'Yes. Both flavors are 100% caffeine-free, vegetarian, and crafted without synthetic food colors.',
  },
  {
    id: 'faq-5',
    question: 'What are the minimum quantities for wholesale orders?',
    answer:
      'Wholesale orders for cafes, restaurants, and retail shops start at 10 crates across any mix of Mango and Orange in 250 ml or 300 ml bottles.',
  },
];
