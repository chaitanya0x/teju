export type FlavorCategory = 'all' | 'tropical' | 'citrus';

export type PackSize = 'small-250ml' | 'large-300ml';

export type PurchaseType = 'one-time' | 'subscribe';

export interface NutritionFacts {
  servingSize: string;
  calories: number;
  totalFat: string;
  sodium: string;
  totalCarb: string;
  dietaryFiber: string;
  totalSugars: string;
  addedSugars: string;
  protein: string;
  potassium: string;
  vitaminC: string;
}

export interface ProductFlavor {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<FlavorCategory, 'all'>;
  categoryLabel: string;
  tagline: string;
  description: string;
  tastingNotes: string[];
  image: string;
  accentHex: string;
  surfaceTint: string;
  calories250: number;
  calories300: number;
  sugarGrams250: number;
  sugarGrams300: number;
  caffeineMg: number;
  fizzLevel: number; // 1-5
  sweetnessLevel: number; // 1-5
  priceSmall: number; // 250 ml bottle
  priceLarge: number; // 300 ml bottle
  tag?: string;
  ingredients: string;
  nutritionSmall: NutritionFacts;
  nutritionLarge: NutritionFacts;
}

export interface CartItem {
  key: string;
  flavorId: string;
  title: string;
  subtitle: string;
  image: string;
  accentHex: string;
  packSize: PackSize;
  purchaseType: PurchaseType;
  unitPrice: number;
  quantity: number;
  customBreakdown?: { flavorId: string; name: string; count: number }[];
}

export interface StockistLocation {
  id: string;
  name: string;
  type: 'Grocery' | 'Cafe' | 'Restaurant' | 'General Store';
  city: string;
  neighborhood: string;
  address: string;
  hours: string;
  stockNote: string;
}

export interface CustomerReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  flavorName: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PlacedOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  email: string;
  paymentMethod: 'card' | 'cod';
  shippingAddress: string;
  itemsCount: number;
  total: number;
}
