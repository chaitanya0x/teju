import { Minus, Plus, RotateCcw, ShoppingBag } from 'lucide-react';
import {
  CUSTOM_PACK_PRESETS,
  CUSTOM_PACK_SLOTS,
  FLAVORS,
  PACK_SIZE_META,
  SUBSCRIBE_DISCOUNT_RATE,
} from '../data/catalog';
import type { PackSize, PurchaseType } from '../types';
import { formatCurrency } from '../utils/storage';
import { ProductImage } from './ProductImage';

interface PackBuilderProps {
  packCounts: Record<string, number>;
  packSize: PackSize;
  purchaseType: PurchaseType;
  onChangePackSize: (size: PackSize) => void;
  onChangePurchaseType: (type: PurchaseType) => void;
  onAdjustFlavor: (flavorId: string, delta: number) => void;
  onApplyPreset: (counts: Record<string, number>) => void;
  onClearPack: () => void;
  onAddCustomPack: () => void;
}

export function PackBuilder({
  packCounts,
  packSize,
  purchaseType,
  onChangePackSize,
  onChangePurchaseType,
  onAdjustFlavor,
  onApplyPreset,
  onClearPack,
  onAddCustomPack,
}: PackBuilderProps) {
  const slots: (typeof FLAVORS)[number][] = [];
  for (const flavor of FLAVORS) {
    const count = packCounts[flavor.id] ?? 0;
    for (let i = 0; i < count; i += 1) {
      slots.push(flavor);
    }
  }

  const filledCount = slots.length;
  const remaining = Math.max(0, CUSTOM_PACK_SLOTS - filledCount);
  const isComplete = filledCount === CUSTOM_PACK_SLOTS;

  const sizeInfo = PACK_SIZE_META[packSize];
  const basePackPrice = sizeInfo.unitPrice * CUSTOM_PACK_SLOTS;
  const displayPrice =
    purchaseType === 'subscribe'
      ? Math.round(basePackPrice * (1 - SUBSCRIBE_DISCOUNT_RATE) * 100) / 100
      : basePackPrice;

  return (
    <section id="pack" className="border-b border-[#D6E0E9] bg-[#EAF0F5]/60">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Visual 6-bottle crate */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#4D5E70]">
                  Mix &amp; match crate · {CUSTOM_PACK_SLOTS} bottles
                </p>
                <h2
                  className="mt-1 font-display font-bold tracking-[-0.02em] text-[#111C28]"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
                >
                  Build your own 6-pack
                </h2>
              </div>

              <span className="font-mono text-sm font-medium text-[#111C28] tabular-nums">
                {filledCount} / {CUSTOM_PACK_SLOTS} bottles
              </span>
            </div>

            <div className="rounded-lg border border-[#D6E0E9] bg-white p-5 sm:p-6">
              <div className="grid grid-cols-3 gap-3.5">
                {Array.from({ length: CUSTOM_PACK_SLOTS }).map((_, index) => {
                  const flavor = slots[index];
                  if (flavor) {
                    return (
                      <button
                        key={`${flavor.id}-${index}`}
                        type="button"
                        onClick={() => onAdjustFlavor(flavor.id, -1)}
                        title={`Remove 1 ${flavor.name}`}
                        aria-label={`Slot ${index + 1}: ${flavor.name}. Click to remove one bottle.`}
                        className="group relative aspect-[4/3] overflow-hidden rounded-md border border-[#D6E0E9] bg-[#EAF0F5] transition-transform duration-150 hover:scale-[0.98]"
                      >
                        <ProductImage
                          src={flavor.image}
                          alt={flavor.name}
                          accentHex={flavor.accentHex}
                          fallbackLabel={flavor.shortName}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-[#111C28]/0 opacity-0 transition-all group-hover:bg-[#111C28]/60 group-hover:opacity-100">
                          <span className="text-xs font-medium text-white">
                            Remove
                          </span>
                        </div>
                      </button>
                    );
                  }

                  return (
                    <div
                      key={`empty-${index}`}
                      aria-label={`Empty slot ${index + 1}`}
                      className="flex aspect-[4/3] items-center justify-center rounded-md border border-dashed border-[#C2D0DC] bg-[#F4F7FA]"
                    >
                      <span className="font-mono text-xs text-[#4D5E70]/55 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#D6E0E9] pt-4 text-xs text-[#4D5E70]">
                <span>
                  {isComplete
                    ? `Crate is full (${sizeInfo.label}). Click any bottle to swap.`
                    : `Pick ${remaining} more ${remaining === 1 ? 'bottle' : 'bottles'} to complete your crate.`}
                </span>
                <button
                  type="button"
                  onClick={onClearPack}
                  disabled={filledCount === 0}
                  className="inline-flex items-center gap-1 font-medium text-[#4D5E70] transition-colors hover:text-[#111C28] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Size, presets, and flavor steppers */}
          <div className="lg:col-span-6 lg:pt-[76px]">
            {/* Bottle size toggle */}
            <div className="mb-5">
              <p className="mb-2 text-xs font-medium text-[#4D5E70]">
                Bottle size
              </p>
              <div className="grid grid-cols-2 gap-3">
                {(['small-250ml', 'large-300ml'] as PackSize[]).map((size) => {
                  const meta = PACK_SIZE_META[size];
                  const active = packSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onChangePackSize(size)}
                      aria-pressed={active}
                      className={`flex flex-col items-start rounded-md border px-4 py-3 text-left transition-colors ${
                        active
                          ? 'border-[#111C28] bg-white'
                          : 'border-[#D6E0E9] bg-transparent hover:border-[#4D5E70]'
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#111C28]">
                        {meta.label}
                      </span>
                      <span className="mt-0.5 font-mono text-xs text-[#4D5E70] tabular-nums">
                        {formatCurrency(meta.unitPrice)} / bottle ·{' '}
                        {formatCurrency(meta.unitPrice * CUSTOM_PACK_SLOTS)} / 6-pack
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick presets */}
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-medium text-[#4D5E70]">
                Quick fill:
              </span>
              {CUSTOM_PACK_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyPreset(preset.counts)}
                  className="min-h-[34px] rounded-md border border-[#D6E0E9] bg-white px-3 py-1.5 text-xs font-medium text-[#111C28] transition-colors hover:border-[#111C28] whitespace-nowrap shrink-0"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Flavor stepper list */}
            <div className="divide-y divide-[#D6E0E9] border-y border-[#D6E0E9]">
              {FLAVORS.map((flavor) => {
                const count = packCounts[flavor.id] ?? 0;
                const kcal =
                  packSize === 'small-250ml'
                    ? flavor.calories250
                    : flavor.calories300;
                const sugar =
                  packSize === 'small-250ml'
                    ? flavor.sugarGrams250
                    : flavor.sugarGrams300;
                return (
                  <div
                    key={flavor.id}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-md bg-[#EAF0F5]">
                        <ProductImage
                          src={flavor.image}
                          alt={flavor.name}
                          accentHex={flavor.accentHex}
                          fallbackLabel={flavor.shortName}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-display text-base font-semibold text-[#111C28]">
                          {flavor.name}
                        </p>
                        <p className="text-xs text-[#4D5E70] tabular-nums">
                          {formatCurrency(sizeInfo.unitPrice)} each · {kcal} kcal ·{' '}
                          {sugar}g sugar
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onAdjustFlavor(flavor.id, -1)}
                        disabled={count === 0}
                        aria-label={`Remove one ${flavor.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D6E0E9] bg-white text-[#111C28] transition-colors hover:border-[#111C28] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center font-mono text-sm font-medium text-[#111C28] tabular-nums">
                        {count}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAdjustFlavor(flavor.id, 1)}
                        disabled={filledCount >= CUSTOM_PACK_SLOTS}
                        aria-label={`Add one ${flavor.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-[#111C28] bg-[#111C28] text-white transition-colors hover:bg-[#0B6E99] hover:border-[#0B6E99] disabled:cursor-not-allowed disabled:border-[#D6E0E9] disabled:bg-[#D6E0E9] disabled:text-[#4D5E70]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Purchase type toggle + CTA */}
            <div className="mt-6 space-y-4">
              <div
                role="radiogroup"
                aria-label="Purchase frequency"
                className="grid grid-cols-2 gap-3"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={purchaseType === 'one-time'}
                  onClick={() => onChangePurchaseType('one-time')}
                  className={`flex flex-col items-start rounded-md border px-4 py-3 text-left transition-colors ${
                    purchaseType === 'one-time'
                      ? 'border-[#111C28] bg-white'
                      : 'border-[#D6E0E9] bg-transparent hover:border-[#4D5E70]'
                  }`}
                >
                  <span className="text-xs font-medium text-[#4D5E70]">
                    One-time crate
                  </span>
                  <span className="mt-0.5 font-mono text-base font-medium text-[#111C28] tabular-nums">
                    {formatCurrency(basePackPrice)}
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={purchaseType === 'subscribe'}
                  onClick={() => onChangePurchaseType('subscribe')}
                  className={`flex flex-col items-start rounded-md border px-4 py-3 text-left transition-colors ${
                    purchaseType === 'subscribe'
                      ? 'border-[#0B6E99] bg-white'
                      : 'border-[#D6E0E9] bg-transparent hover:border-[#4D5E70]'
                  }`}
                >
                  <span className="text-xs font-medium text-[#0B6E99]">
                    Subscribe · Save 15%
                  </span>
                  <span className="mt-0.5 font-mono text-base font-medium text-[#111C28] tabular-nums">
                    {formatCurrency(
                      Math.round(
                        basePackPrice * (1 - SUBSCRIBE_DISCOUNT_RATE) * 100,
                      ) / 100,
                    )}
                    <span className="ml-1 text-xs font-sans font-normal text-[#4D5E70]">
                      / month
                    </span>
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={onAddCustomPack}
                disabled={!isComplete}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#0B6E99] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#085475] disabled:cursor-not-allowed disabled:bg-[#D6E0E9] disabled:text-[#4D5E70]"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                <span className="tabular-nums">
                  {isComplete
                    ? `Add 6-Pack (${sizeInfo.shortLabel}) — ${formatCurrency(displayPrice)}`
                    : `Pick ${remaining} more ${remaining === 1 ? 'bottle' : 'bottles'}`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
