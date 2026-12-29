import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { PACK_SIZE_META, SUBSCRIBE_DISCOUNT_RATE } from '../data/catalog';
import type { PackSize, ProductFlavor, PurchaseType } from '../types';
import { formatCurrency } from '../utils/storage';
import { ProductImage } from './ProductImage';

interface FlavorModalProps {
  flavor: ProductFlavor | null;
  onClose: () => void;
  onAddToCart: (
    flavor: ProductFlavor,
    packSize: PackSize,
    purchaseType: PurchaseType,
    quantity: number,
  ) => void;
}

export function FlavorModal({
  flavor,
  onClose,
  onAddToCart,
}: FlavorModalProps) {
  const [packSize, setPackSize] = useState<PackSize>('small-250ml');
  const [purchaseType, setPurchaseType] = useState<PurchaseType>('one-time');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!flavor) return;
    setPackSize('small-250ml');
    setPurchaseType('one-time');
    setQuantity(1);

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [flavor, onClose]);

  if (!flavor) return null;

  const basePrice =
    packSize === 'small-250ml' ? flavor.priceSmall : flavor.priceLarge;
  const nutrition =
    packSize === 'small-250ml' ? flavor.nutritionSmall : flavor.nutritionLarge;
  const unitPrice =
    purchaseType === 'subscribe'
      ? Math.round(basePrice * (1 - SUBSCRIBE_DISCOUNT_RATE) * 100) / 100
      : basePrice;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="flavor-modal-title"
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-lg bg-[#F4F7FA] shadow-xl md:grid-cols-12 animate-surface-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#111C28] transition-colors hover:bg-[#111C28] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Product photo */}
        <div className="bg-[#EAF0F5] md:col-span-5">
          <div className="aspect-[4/3] w-full md:h-full md:aspect-auto">
            <ProductImage
              src={flavor.image}
              alt={`${flavor.name} chilled bottle`}
              accentHex={flavor.accentHex}
              fallbackLabel={flavor.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Right: Contiguous Purchase Module + Nutrition */}
        <div className="flex flex-col gap-6 p-6 sm:p-8 md:col-span-7">
          <div>
            <p className="text-xs font-medium text-[#4D5E70]">
              {flavor.categoryLabel} · {nutrition.servingSize} · Caffeine-free
            </p>
            <h2
              id="flavor-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#111C28] sm:text-3xl"
            >
              {flavor.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4D5E70]">
              {flavor.description}
            </p>
            <p className="mt-3 text-xs text-[#111C28]">
              <span className="font-medium text-[#4D5E70]">Notes: </span>
              {flavor.tastingNotes.join(' · ')}
            </p>
          </div>

          {/* Fizz & Sweetness bars */}
          <div className="grid grid-cols-2 gap-6 border-y border-[#D6E0E9] py-4 text-xs">
            <div>
              <div className="flex items-center justify-between text-[#4D5E70]">
                <span>Fizz</span>
                <span className="font-mono text-[#111C28] tabular-nums">
                  {flavor.fizzLevel}/5
                </span>
              </div>
              <div className="mt-2 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 flex-1 rounded-sm ${
                      i < flavor.fizzLevel ? 'bg-[#111C28]' : 'bg-[#D6E0E9]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-[#4D5E70]">
                <span>Sweetness</span>
                <span className="font-mono text-[#111C28] tabular-nums">
                  {flavor.sweetnessLevel}/5
                </span>
              </div>
              <div className="mt-2 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 flex-1 rounded-sm ${
                      i < flavor.sweetnessLevel ? 'bg-[#111C28]' : 'bg-[#D6E0E9]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottle size selector */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              {(['small-250ml', 'large-300ml'] as PackSize[]).map((size) => {
                const active = packSize === size;
                const price =
                  size === 'small-250ml' ? flavor.priceSmall : flavor.priceLarge;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setPackSize(size)}
                    className={`flex flex-col items-start rounded-md border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? 'border-[#111C28] bg-white font-semibold text-[#111C28]'
                        : 'border-[#D6E0E9] bg-transparent text-[#4D5E70] hover:border-[#111C28]'
                    }`}
                  >
                    <span className="text-xs">{PACK_SIZE_META[size].label}</span>
                    <span className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#111C28]">
                      {formatCurrency(price)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Frequency toggle */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPurchaseType('one-time')}
                className={`rounded-md border px-3.5 py-2 text-left text-xs transition-colors ${
                  purchaseType === 'one-time'
                    ? 'border-[#111C28] bg-white text-[#111C28]'
                    : 'border-[#D6E0E9] text-[#4D5E70] hover:border-[#111C28]'
                }`}
              >
                <span className="block font-medium">One-time order</span>
                <span className="font-mono tabular-nums">
                  {formatCurrency(basePrice)} / bottle
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPurchaseType('subscribe')}
                className={`rounded-md border px-3.5 py-2 text-left text-xs transition-colors ${
                  purchaseType === 'subscribe'
                    ? 'border-[#0B6E99] bg-white text-[#111C28]'
                    : 'border-[#D6E0E9] text-[#4D5E70] hover:border-[#111C28]'
                }`}
              >
                <span className="block font-medium text-[#0B6E99]">
                  Subscribe &amp; Save 15%
                </span>
                <span className="font-mono tabular-nums">
                  {formatCurrency(
                    Math.round(basePrice * (1 - SUBSCRIBE_DISCOUNT_RATE) * 100) /
                      100,
                  )}{' '}
                  / bottle
                </span>
              </button>
            </div>
          </div>

          {/* Quantity + Add CTA */}
          <div className="flex items-center gap-3">
            <div className="flex h-12 items-center rounded-md border border-[#D6E0E9] bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-full w-10 items-center justify-center text-[#111C28] hover:bg-[#EAF0F5]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center font-mono text-sm font-medium tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(24, q + 1))}
                aria-label="Increase quantity"
                className="flex h-full w-10 items-center justify-center text-[#111C28] hover:bg-[#EAF0F5]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(flavor, packSize, purchaseType, quantity);
                onClose();
              }}
              className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md bg-[#0B6E99] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#085475]"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              <span className="tabular-nums">
                Add to Bag — {formatCurrency(unitPrice * quantity)}
              </span>
            </button>
          </div>

          {/* Nutrition & Ingredients */}
          <div className="border-t border-[#D6E0E9] pt-5 text-xs">
            <h3 className="font-display text-sm font-semibold text-[#111C28]">
              Nutrition facts ({nutrition.servingSize})
            </h3>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 border-y border-[#D6E0E9] py-3 tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#4D5E70]">Calories</dt>
                <dd className="font-mono font-medium text-[#111C28]">
                  {nutrition.calories}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4D5E70]">Total Sugars</dt>
                <dd className="font-mono font-medium text-[#111C28]">
                  {nutrition.totalSugars}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4D5E70]">Total Carbs</dt>
                <dd className="font-mono font-medium text-[#111C28]">
                  {nutrition.totalCarb}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4D5E70]">Added Sugars</dt>
                <dd className="font-mono font-medium text-[#111C28]">
                  {nutrition.addedSugars}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4D5E70]">Sodium</dt>
                <dd className="font-mono font-medium text-[#111C28]">
                  {nutrition.sodium}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4D5E70]">Potassium</dt>
                <dd className="font-mono font-medium text-[#111C28]">
                  {nutrition.potassium}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4D5E70]">Dietary Fiber</dt>
                <dd className="font-mono font-medium text-[#111C28]">
                  {nutrition.dietaryFiber}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4D5E70]">Vitamin C</dt>
                <dd className="font-mono font-medium text-[#111C28]">
                  {nutrition.vitaminC}
                </dd>
              </div>
            </dl>
            <p className="mt-3 leading-relaxed text-[#4D5E70]">
              <span className="font-medium text-[#111C28]">Ingredients: </span>
              {flavor.ingredients}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
