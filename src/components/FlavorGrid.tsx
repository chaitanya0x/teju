import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { FLAVOR_CATEGORIES, FLAVORS } from '../data/catalog';
import type { FlavorCategory, PackSize, ProductFlavor } from '../types';
import { formatCurrency } from '../utils/storage';
import { ProductImage } from './ProductImage';

interface FlavorGridProps {
  onSelectFlavor: (flavor: ProductFlavor) => void;
  onQuickAdd: (flavor: ProductFlavor, packSize: PackSize) => void;
}

export function FlavorGrid({ onSelectFlavor, onQuickAdd }: FlavorGridProps) {
  const [category, setCategory] = useState<FlavorCategory>('all');

  const filteredFlavors = useMemo(() => {
    if (category === 'all') return FLAVORS;
    return FLAVORS.filter((flavor) => flavor.category === category);
  }, [category]);

  return (
    <section id="flavors" className="border-b border-[#D6E0E9]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        {/* Section header + category toggle */}
        <div className="flex flex-col gap-6 border-b border-[#D6E0E9] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.06em] text-[#4D5E70]">
              Bottle lineup · Small (250 ml) &amp; Large (300 ml)
            </p>
            <h2
              className="font-display font-bold tracking-[-0.02em] text-[#111C28]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Shop Mango &amp; Orange
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter flavors"
            className="flex w-fit items-center gap-1 rounded-md bg-[#EAF0F5] p-1"
          >
            {FLAVOR_CATEGORIES.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id)}
                  aria-pressed={active}
                  className={`rounded px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#111C28] shadow-sm'
                      : 'text-[#4D5E70] hover:text-[#111C28]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 2-column editorial bottle showcase */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {filteredFlavors.map((flavor) => (
            <article
              key={flavor.id}
              className="group flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectFlavor(flavor)}
                  className="block w-full overflow-hidden rounded-lg bg-[#EAF0F5] text-left focus-visible:outline-offset-2"
                  aria-label={`View details for ${flavor.name}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ProductImage
                      src={flavor.image}
                      alt={`${flavor.name} chilled glass bottle`}
                      accentHex={flavor.accentHex}
                      fallbackLabel={flavor.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <div className="mt-5 flex items-center gap-2 text-xs text-[#4D5E70]">
                  <span className="uppercase tracking-[0.06em]">
                    {flavor.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Caffeine-free</span>
                  {flavor.tag && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#111C28]">
                        {flavor.tag}
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-1.5 flex items-baseline justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectFlavor(flavor)}
                    className="text-left"
                  >
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#111C28] transition-colors group-hover:text-[#0B6E99]">
                      {flavor.name}
                    </h3>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectFlavor(flavor)}
                    className="text-xs font-medium text-[#4D5E70] underline-offset-4 transition-colors hover:text-[#111C28] hover:underline whitespace-nowrap shrink-0"
                  >
                    Nutrition &amp; details
                  </button>
                </div>

                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#4D5E70]">
                  {flavor.description}
                </p>
              </div>

              {/* Dual bottle-size quick-add strip */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#D6E0E9] pt-5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onQuickAdd(flavor, 'small-250ml')}
                  className="flex min-h-[48px] items-center justify-between gap-3 rounded-md border border-[#D6E0E9] bg-white px-4 py-2.5 text-left transition-colors hover:border-[#111C28]"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#111C28]">
                      Small Bottle · 250 ml
                    </p>
                    <p className="font-mono text-xs text-[#4D5E70] tabular-nums">
                      {formatCurrency(flavor.priceSmall)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#111C28]">
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    Add
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onQuickAdd(flavor, 'large-300ml')}
                  className="flex min-h-[48px] items-center justify-between gap-3 rounded-md border border-[#111C28] bg-[#111C28] px-4 py-2.5 text-left text-white transition-colors hover:border-[#0B6E99] hover:bg-[#0B6E99]"
                >
                  <div>
                    <p className="text-xs font-semibold">
                      Large Bottle · 300 ml
                    </p>
                    <p className="font-mono text-xs text-white/85 tabular-nums">
                      {formatCurrency(flavor.priceLarge)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium">
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    Add
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
