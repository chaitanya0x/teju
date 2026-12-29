import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  showAnnouncement: boolean;
  onDismissAnnouncement: () => void;
}

const NAV_LINKS = [
  { href: '#flavors', label: 'Flavors' },
  { href: '#pack', label: 'Build a Pack' },
  { href: '#craft', label: 'Our Craft' },
  { href: '#wholesale', label: 'Wholesale' },
];

export function Header({
  cartCount,
  onOpenCart,
  showAnnouncement,
  onDismissAnnouncement,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40">
      {showAnnouncement && (
        <div className="hidden sm:flex h-9 items-center justify-between bg-[#111C28] px-6 text-xs text-[#F4F7FA]">
          <div className="mx-auto flex items-center gap-2 tracking-wide">
            <span>Free delivery on orders over ₹299</span>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <span>Small (250 ml) ₹30 · Large (300 ml) ₹50</span>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <span className="font-mono">Code TEJU10 for 10% off</span>
          </div>
          <button
            type="button"
            onClick={onDismissAnnouncement}
            aria-label="Dismiss announcement"
            className="rounded p-1 text-[#F4F7FA]/75 transition-colors hover:text-[#F4F7FA]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <header className="border-b border-[#D6E0E9] bg-[#F4F7FA]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-display text-2xl font-bold tracking-tight text-[#111C28] whitespace-nowrap shrink-0"
          >
            Teju
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4D5E70]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#111C28] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#111C28] after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#111C28] px-4 py-2 text-sm font-medium text-[#F4F7FA] transition-colors hover:bg-[#0B6E99] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              <span>Bag</span>
              <span className="font-mono text-xs tabular-nums opacity-90">
                ({cartCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D6E0E9] text-[#111C28] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#D6E0E9] bg-[#F4F7FA] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#D6E0E9]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-base font-medium text-[#111C28] transition-colors hover:text-[#0B6E99]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}
