import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FLAVORS } from '../data/catalog';
import type { ProductFlavor } from '../types';
import { formatCurrency } from '../utils/storage';
import { ProductImage } from './ProductImage';

interface HeroSectionProps {
  onSelectFlavor: (flavor: ProductFlavor) => void;
}

const PROMISE_ITEMS = [
  { value: '₹30', label: 'Small Bottle (250 ml)' },
  { value: '₹50', label: 'Large Bottle (300 ml)' },
  { value: '16–18%', label: 'Real mango & orange fruit' },
  { value: '0 mg', label: 'Caffeine-free sparkling refreshment' },
];

export function HeroSection({ onSelectFlavor }: HeroSectionProps) {
  const [activeId, setActiveId] = useState(FLAVORS[0].id);
  const activeFlavor = FLAVORS.find((f) => f.id === activeId) ?? FLAVORS[0];

  return (
    <section id="top" className="border-b border-[#D6E0E9]">
      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial copy */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-[0.06em] text-[#4D5E70]">
                Mango &amp; Orange · Eluru, Andhra Pradesh, India
              </p>

              <h1
                className="font-display font-bold leading-[1.06] tracking-[-0.025em] text-[#111C28]"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4rem)' }}
              >
                Real mango. Bright orange. Crisp fizz.
              </h1>

              <p className="max-w-[44ch] text-base leading-relaxed text-[#4D5E70]">
                Teju crafts bold fruit soft drinks in two chilled bottle sizes:
                Small (250 ml) for ₹30 and Large (300 ml) for ₹50. Pure tropical
                sweetness and lively citrus sparkle in every pour.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#flavors"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B6E99] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#085475] whitespace-nowrap shrink-0"
                >
                  <span>Shop Bottles</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
                <a
                  href="#pack"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#111C28] px-1 py-2 text-sm font-medium text-[#111C28] transition-colors hover:border-[#0B6E99] hover:text-[#0B6E99] whitespace-nowrap shrink-0"
                >
                  <span>Build a 6-Pack</span>
                </a>
              </div>
            </div>

            {/* Interactive hero flavor switcher */}
            <div className="mt-10 border-t border-[#D6E0E9] pt-6">
              <p className="mb-3 text-xs font-medium text-[#4D5E70]">
                Preview flavor
              </p>
              <div
                role="tablist"
                aria-label="Preview Teju flavors"
                className="flex flex-wrap gap-2"
              >
                {FLAVORS.map((flavor) => {
                  const isActive = flavor.id === activeFlavor.id;
                  return (
                    <button
                      key={flavor.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveId(flavor.id)}
                      className={`min-h-[40px] rounded-md px-5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#111C28] text-[#F4F7FA]'
                          : 'border border-[#D6E0E9] bg-white text-[#4D5E70] hover:border-[#111C28] hover:text-[#111C28]'
                      }`}
                    >
                      {flavor.shortName}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right studio photograph stage */}
          <div className="lg:col-span-7">
            <div className="group relative h-full min-h-[340px] overflow-hidden rounded-lg bg-[#EAF0F5] aspect-[4/3] lg:aspect-auto lg:min-h-[480px]">
              <ProductImage
                key={activeFlavor.id}
                src={activeFlavor.image}
                alt={`${activeFlavor.name} chilled glass soft drink bottle with fresh fruit`}
                accentHex={activeFlavor.accentHex}
                fallbackLabel={activeFlavor.name}
                className="h-full w-full object-cover animate-surface-in"
              />

              {/* Subtle bottom scrim for legible caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div className="text-white">
                  <p className="text-xs font-medium text-white/85 tabular-nums">
                    250 ml · {formatCurrency(activeFlavor.priceSmall)} &nbsp;/&nbsp; 300 ml ·{' '}
                    {formatCurrency(activeFlavor.priceLarge)}
                  </p>
                  <p className="mt-0.5 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    {activeFlavor.name}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectFlavor(activeFlavor)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-white px-4 py-2 text-xs font-medium text-[#111C28] transition-colors hover:bg-[#EAF0F5] whitespace-nowrap shrink-0"
                >
                  <span>Choose size</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column editorial strip */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#D6E0E9] pt-8 lg:grid-cols-4 lg:gap-8">
          {PROMISE_ITEMS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-display text-xl font-semibold tracking-tight text-[#111C28] tabular-nums">
                {item.value}
              </p>
              <p className="text-sm text-[#4D5E70]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
