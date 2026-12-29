import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CraftSection } from './components/CraftSection';
import { FlavorGrid } from './components/FlavorGrid';
import { FlavorModal } from './components/FlavorModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PackBuilder } from './components/PackBuilder';
import { WholesaleAndStockists } from './components/WholesaleAndStockists';
import {
  CUSTOM_PACK_SLOTS,
  FLAVORS,
  PACK_SIZE_META,
  SUBSCRIBE_DISCOUNT_RATE,
} from './data/catalog';
import type {
  CartItem,
  PackSize,
  PlacedOrder,
  ProductFlavor,
  PurchaseType,
} from './types';
import { readStorage, writeStorage } from './utils/storage';

const CART_STORAGE_KEY = 'teju_cart_v2';
const PACK_STORAGE_KEY = 'teju_custom_pack_v2';

const DEFAULT_PACK_COUNTS: Record<string, number> = {
  mango: 3,
  orange: 3,
};

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, []),
  );
  const [packCounts, setPackCounts] = useState<Record<string, number>>(() =>
    readStorage<Record<string, number>>(PACK_STORAGE_KEY, DEFAULT_PACK_COUNTS),
  );
  const [packSize, setPackSize] = useState<PackSize>('small-250ml');
  const [packPurchaseType, setPackPurchaseType] =
    useState<PurchaseType>('one-time');
  const [selectedFlavor, setSelectedFlavor] = useState<ProductFlavor | null>(
    null,
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, cartItems);
  }, [cartItems]);

  useEffect(() => {
    writeStorage(PACK_STORAGE_KEY, packCounts);
  }, [packCounts]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  function showToast(message: string) {
    setToast(message);
  }

  function handleAddFlavor(
    flavor: ProductFlavor,
    size: PackSize,
    purchaseType: PurchaseType,
    quantity: number,
  ) {
    const basePrice =
      size === 'small-250ml' ? flavor.priceSmall : flavor.priceLarge;
    const unitPrice =
      purchaseType === 'subscribe'
        ? Math.round(basePrice * (1 - SUBSCRIBE_DISCOUNT_RATE) * 100) / 100
        : basePrice;

    const sizeMeta = PACK_SIZE_META[size];
    const key = `${flavor.id}::${size}::${purchaseType}`;
    const subtitle = `${sizeMeta.label} · ${
      purchaseType === 'subscribe' ? 'Monthly (-15%)' : 'One-time'
    }`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(48, item.quantity + quantity) }
            : item,
        );
      }
      return [
        ...prev,
        {
          key,
          flavorId: flavor.id,
          title: flavor.name,
          subtitle,
          image: flavor.image,
          accentHex: flavor.accentHex,
          packSize: size,
          purchaseType,
          unitPrice,
          quantity,
        },
      ];
    });

    showToast(`Added ${flavor.name} (${sizeMeta.shortLabel}) to your bag.`);
  }

  function handleQuickAdd(flavor: ProductFlavor, size: PackSize) {
    handleAddFlavor(flavor, size, 'one-time', 1);
  }

  function handleAdjustPackFlavor(flavorId: string, delta: number) {
    setPackCounts((prev) => {
      const currentTotal = Object.values(prev).reduce((a, b) => a + b, 0);
      const currentCount = prev[flavorId] ?? 0;
      if (delta > 0 && currentTotal >= CUSTOM_PACK_SLOTS) return prev;
      const nextCount = Math.max(0, currentCount + delta);
      return { ...prev, [flavorId]: nextCount };
    });
  }

  function handleApplyPreset(counts: Record<string, number>) {
    setPackCounts({ ...counts });
  }

  function handleClearPack() {
    setPackCounts({ mango: 0, orange: 0 });
  }

  function handleAddCustomPack() {
    const breakdown = FLAVORS.map((f) => ({
      flavorId: f.id,
      name: f.shortName,
      count: packCounts[f.id] ?? 0,
    })).filter((entry) => entry.count > 0);

    const totalBottles = breakdown.reduce((sum, entry) => sum + entry.count, 0);
    if (totalBottles !== CUSTOM_PACK_SLOTS) return;

    const sizeMeta = PACK_SIZE_META[packSize];
    const basePackPrice = sizeMeta.unitPrice * CUSTOM_PACK_SLOTS;
    const unitPrice =
      packPurchaseType === 'subscribe'
        ? Math.round(basePackPrice * (1 - SUBSCRIBE_DISCOUNT_RATE) * 100) / 100
        : basePackPrice;

    const signature = breakdown
      .map((entry) => `${entry.flavorId}:${entry.count}`)
      .join('|');
    const key = `custom-6::${packSize}::${signature}::${packPurchaseType}`;
    const leadFlavor =
      FLAVORS.find((f) => f.id === breakdown[0].flavorId) ?? FLAVORS[0];

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + 1) }
            : item,
        );
      }
      return [
        ...prev,
        {
          key,
          flavorId: 'custom-6',
          title: `Custom 6-Pack (${sizeMeta.shortLabel})`,
          subtitle: `${sizeMeta.label} · ${
            packPurchaseType === 'subscribe' ? 'Monthly (-15%)' : 'One-time'
          }`,
          image: leadFlavor.image,
          accentHex: leadFlavor.accentHex,
          packSize,
          purchaseType: packPurchaseType,
          unitPrice,
          quantity: 1,
          customBreakdown: breakdown,
        },
      ];
    });

    setCartOpen(true);
    showToast(`Custom 6-pack (${sizeMeta.shortLabel}) added to your bag.`);
  }

  function handleUpdateCartQty(key: string, delta: number) {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function handleRemoveCartItem(key: string) {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }

  function handleCompleteOrder(order: PlacedOrder) {
    setCartItems([]);
    showToast(`Order #${order.orderNumber} confirmed.`);
  }

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#111C28]">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        showAnnouncement={showAnnouncement}
        onDismissAnnouncement={() => setShowAnnouncement(false)}
      />

      <main>
        <HeroSection onSelectFlavor={setSelectedFlavor} />

        <FlavorGrid
          onSelectFlavor={setSelectedFlavor}
          onQuickAdd={handleQuickAdd}
        />

        <PackBuilder
          packCounts={packCounts}
          packSize={packSize}
          purchaseType={packPurchaseType}
          onChangePackSize={setPackSize}
          onChangePurchaseType={setPackPurchaseType}
          onAdjustFlavor={handleAdjustPackFlavor}
          onApplyPreset={handleApplyPreset}
          onClearPack={handleClearPack}
          onAddCustomPack={handleAddCustomPack}
        />

        <CraftSection />

        <WholesaleAndStockists onNotify={showToast} />
      </main>

      <Footer onNotify={showToast} />

      <FlavorModal
        flavor={selectedFlavor}
        onClose={() => setSelectedFlavor(null)}
        onAddToCart={handleAddFlavor}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCompleteOrder={handleCompleteOrder}
      />

      {/* Non-blocking subtle toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-md bg-[#111C28] px-4 py-2.5 text-xs font-medium text-[#F4F7FA] shadow-lg animate-surface-in"
        >
          <Check className="h-3.5 w-3.5 text-[#0B6E99]" strokeWidth={2.5} />
          <span className="whitespace-nowrap">{toast}</span>
        </div>
      )}
    </div>
  );
}
