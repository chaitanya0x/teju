import { Star } from 'lucide-react';
import {
  COMPARISON_ROWS,
  CRAFT_INGREDIENTS_IMAGE,
  REVIEWS,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

export function CraftSection() {
  return (
    <section id="craft" className="border-b border-[#D6E0E9]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        {/* Editorial 2-column craft split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-lg bg-[#EAF0F5] aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
              <ProductImage
                src={CRAFT_INGREDIENTS_IMAGE}
                alt="Fresh halved golden mangoes, sliced oranges, sparkling glass pitcher, and chilled citrus soda poured over ice on limestone"
                accentHex="#C98A1C"
                fallbackLabel="Teju Mango & Orange fresh fruit ingredients"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-[0.06em] text-[#4D5E70]">
                Ingredients &amp; pricing
              </p>
              <h2
                className="font-display font-bold tracking-[-0.02em] text-[#111C28]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                Real fruit flavor, honestly priced.
              </h2>
              <p className="max-w-[54ch] text-base leading-relaxed text-[#4D5E70]">
                Every bottle of Teju starts with real Alphonso mango pulp or
                pressed orchard orange juice—never synthetic food dyes or heavy
                syrup aftertaste. Pick the compact 250 ml bottle (₹30) for quick
                refreshment or the 300 ml large bottle (₹50) to share over ice.
              </p>
            </div>

            {/* Clean hairline comparison table */}
            <div className="mt-8 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#111C28] text-xs font-medium text-[#4D5E70]">
                    <th className="py-2.5 pr-4 font-medium">Comparison</th>
                    <th className="py-2.5 px-4 font-semibold text-[#111C28]">
                      Teju
                    </th>
                    <th className="py-2.5 pl-4 font-medium">
                      Conventional Soda
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D6E0E9]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.metric}>
                      <td className="py-3 pr-4 text-[#4D5E70]">{row.metric}</td>
                      <td className="py-3 px-4 font-medium text-[#111C28] tabular-nums">
                        {row.teju}
                      </td>
                      <td className="py-3 pl-4 text-[#4D5E70] tabular-nums">
                        {row.conventional}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Adjacent social proof (claim-to-proof adjacency) */}
        <div className="mt-16 border-t border-[#D6E0E9] pt-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {REVIEWS.map((review) => (
              <figure key={review.id} className="flex flex-col justify-between">
                <div>
                  <div
                    className="flex items-center gap-0.5 text-[#0B6E99]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-current"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-sm leading-relaxed text-[#111C28]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-5 border-t border-[#D6E0E9] pt-3 text-xs text-[#4D5E70]">
                  <p className="font-semibold text-[#111C28]">{review.author}</p>
                  <p className="mt-0.5">
                    {review.role} · {review.location}
                  </p>
                  <p className="mt-0.5 text-[#4D5E70]/80">
                    Verified buyer · {review.flavorName}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
