import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  FLAT_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
} from '../data/catalog';
import type { CartItem, PlacedOrder } from '../types';
import { formatCurrency } from '../utils/storage';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCompleteOrder: (order: PlacedOrder) => void;
}

type DrawerView = 'bag' | 'checkout' | 'confirmation';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCompleteOrder,
}: CartDrawerProps) {
  const [view, setView] = useState<DrawerView>('bag');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  // Checkout form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (view === 'confirmation' && items.length > 0) {
      setView('bag');
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, view, items.length]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );
  const promoObj = appliedPromo ? PROMO_CODES[appliedPromo] : null;
  const discountAmount = promoObj
    ? Math.round(subtotal * promoObj.rate * 100) / 100
    : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingFee =
    items.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : FLAT_SHIPPING_FEE;
  const total = discountedSubtotal + shippingFee;
  const freeShipRemaining = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal,
  );
  const freeShipPercent = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100),
  );

  function handleApplyPromo() {
    setPromoError('');
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (!PROMO_CODES[code]) {
      setPromoError('Invalid code. Try TEJU10 for 10% off.');
      return;
    }
    setAppliedPromo(code);
    setPromoInput('');
  }

  function handlePlaceOrder(event: FormEvent) {
    event.preventDefault();
    setCheckoutError('');

    if (
      !fullName.trim() ||
      !email.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setCheckoutError('Please complete all required delivery details.');
      return;
    }

    const order: PlacedOrder = {
      orderNumber: `TJ-${Math.floor(1040 + Math.random() * 8900)}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      customerName: fullName.trim(),
      email: email.trim(),
      paymentMethod,
      shippingAddress: `${address.trim()}, ${city.trim()} ${postalCode.trim()}`,
      itemsCount: items.reduce((sum, i) => sum + i.quantity, 0),
      total,
    };

    setConfirmedOrder(order);
    onCompleteOrder(order);
    setAppliedPromo(null);
    setView('confirmation');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#F4F7FA] shadow-2xl animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#D6E0E9] px-6">
          <div className="flex items-center gap-2">
            {view === 'checkout' && (
              <button
                type="button"
                onClick={() => setView('bag')}
                aria-label="Back to bag"
                className="mr-1 rounded p-1 text-[#4D5E70] hover:text-[#111C28]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#111C28]">
              {view === 'bag'
                ? 'Your Bag'
                : view === 'checkout'
                  ? 'Demo Checkout'
                  : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              if (view === 'confirmation') setView('bag');
            }}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#4D5E70] transition-colors hover:bg-[#D6E0E9]/60 hover:text-[#111C28]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {view === 'confirmation' && confirmedOrder ? (
          <div className="flex flex-1 flex-col justify-between p-6">
            <div className="space-y-4 py-6">
              <CheckCircle2
                className="h-10 w-10 text-[#0B6E99]"
                strokeWidth={1.75}
              />
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#111C28]">
                Order #{confirmedOrder.orderNumber} confirmed
              </h3>
              <p className="text-sm leading-relaxed text-[#4D5E70]">
                Thank you, {confirmedOrder.customerName}. This is a preview
                checkout confirmation—no card was charged. A receipt summary
                would be sent to{' '}
                <span className="font-medium text-[#111C28]">
                  {confirmedOrder.email}
                </span>
                .
              </p>

              <dl className="mt-6 space-y-2.5 border-y border-[#D6E0E9] py-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#4D5E70]">Date</dt>
                  <dd className="text-[#111C28]">{confirmedOrder.createdAt}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#4D5E70]">Items ordered</dt>
                  <dd className="font-mono text-[#111C28] tabular-nums">
                    {confirmedOrder.itemsCount}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#4D5E70]">Payment</dt>
                  <dd className="text-[#111C28]">
                    {confirmedOrder.paymentMethod === 'cod'
                      ? 'Cash on Delivery'
                      : 'UPI / Card (Demo)'}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#4D5E70]">Deliver to</dt>
                  <dd className="max-w-[220px] text-right text-[#111C28]">
                    {confirmedOrder.shippingAddress}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#D6E0E9] pt-2.5 font-semibold">
                  <dt className="text-[#111C28]">Total</dt>
                  <dd className="font-mono text-[#111C28] tabular-nums">
                    {formatCurrency(confirmedOrder.total)}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={() => {
                setView('bag');
                onClose();
              }}
              className="flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#111C28] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0B6E99]"
            >
              Continue shopping
            </button>
          </div>
        ) : view === 'checkout' ? (
          <form
            onSubmit={handlePlaceOrder}
            className="flex flex-1 flex-col overflow-y-auto"
            noValidate
          >
            <div className="flex-1 space-y-4 p-6">
              <p className="rounded-md border border-[#D6E0E9] bg-[#EAF0F5] px-3.5 py-2.5 text-xs text-[#4D5E70]">
                Demo storefront checkout. No real payment is processed.
              </p>

              <div>
                <label
                  htmlFor="co-name"
                  className="block text-xs font-medium text-[#111C28]"
                >
                  Full name
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-[#D6E0E9] bg-white px-3 text-sm focus:border-[#111C28] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="co-email"
                    className="block text-xs font-medium text-[#111C28]"
                  >
                    Email
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-[#D6E0E9] bg-white px-3 text-sm focus:border-[#111C28] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="co-phone"
                    className="block text-xs font-medium text-[#111C28]"
                  >
                    Phone (optional)
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-[#D6E0E9] bg-white px-3 text-sm focus:border-[#111C28] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="co-address"
                  className="block text-xs font-medium text-[#111C28]"
                >
                  Street address
                </label>
                <input
                  id="co-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-[#D6E0E9] bg-white px-3 text-sm focus:border-[#111C28] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="co-city"
                    className="block text-xs font-medium text-[#111C28]"
                  >
                    City
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-[#D6E0E9] bg-white px-3 text-sm focus:border-[#111C28] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="co-zip"
                    className="block text-xs font-medium text-[#111C28]"
                  >
                    PIN code
                  </label>
                  <input
                    id="co-zip"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-[#D6E0E9] bg-white px-3 text-sm focus:border-[#111C28] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs font-medium text-[#111C28]">
                  Payment method
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`rounded-md border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#111C28] bg-white text-[#111C28]'
                        : 'border-[#D6E0E9] text-[#4D5E70]'
                    }`}
                  >
                    UPI / Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`rounded-md border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#111C28] bg-white text-[#111C28]'
                        : 'border-[#D6E0E9] text-[#4D5E70]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>

              {checkoutError && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {checkoutError}
                </p>
              )}
            </div>

            <div className="border-t border-[#D6E0E9] bg-white p-6">
              <div className="mb-4 flex items-center justify-between text-sm font-semibold">
                <span>Total due (INR)</span>
                <span className="font-mono tabular-nums">
                  {formatCurrency(total)}
                </span>
              </div>
              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#0B6E99] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#085475]"
              >
                Place demo order
              </button>
            </div>
          </form>
        ) : (
          /* Bag view */
          <>
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <ShoppingBag className="h-9 w-9 text-[#4D5E70]/60" strokeWidth={1.5} />
                <div>
                  <p className="font-display text-lg font-semibold text-[#111C28]">
                    Your bag is empty
                  </p>
                  <p className="mt-1 text-sm text-[#4D5E70]">
                    Add Mango or Orange bottles (₹30 / ₹50) or build a mixed 6-pack.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[40px] items-center rounded-md bg-[#111C28] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0B6E99]"
                >
                  Browse flavors
                </button>
              </div>
            ) : (
              <>
                {/* Free shipping progress */}
                <div className="border-b border-[#D6E0E9] bg-white px-6 py-3.5">
                  <p className="text-xs text-[#4D5E70]">
                    {freeShipRemaining === 0 ? (
                      <span className="font-medium text-[#111C28]">
                        Free delivery unlocked on this order.
                      </span>
                    ) : (
                      <>
                        Add{' '}
                        <span className="font-mono font-medium text-[#111C28] tabular-nums">
                          {formatCurrency(freeShipRemaining)}
                        </span>{' '}
                        more for free delivery.
                      </>
                    )}
                  </p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EAF0F5]">
                    <div
                      className="h-full rounded-full bg-[#0B6E99] transition-transform duration-300 origin-left"
                      style={{ transform: `scaleX(${freeShipPercent / 100})` }}
                    />
                  </div>
                </div>

                {/* Line items */}
                <div className="flex-1 overflow-y-auto px-6">
                  <ul className="divide-y divide-[#D6E0E9]">
                    {items.map((item) => (
                      <li key={item.key} className="flex gap-4 py-5">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-[#EAF0F5]">
                          <ProductImage
                            src={item.image}
                            alt={item.title}
                            accentHex={item.accentHex}
                            fallbackLabel={item.title}
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <p className="truncate font-display text-sm font-semibold text-[#111C28]">
                                {item.title}
                              </p>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label={`Remove ${item.title}`}
                                className="rounded p-1 text-[#4D5E70] transition-colors hover:text-[#B91C1C]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="text-xs text-[#4D5E70]">
                              {item.subtitle}
                            </p>
                            {item.customBreakdown && (
                              <p className="mt-1 text-[11px] leading-snug text-[#4D5E70]/85">
                                {item.customBreakdown
                                  .filter((b) => b.count > 0)
                                  .map((b) => `${b.count}× ${b.name}`)
                                  .join(', ')}
                              </p>
                            )}
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center rounded border border-[#D6E0E9] bg-white">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                aria-label={`Decrease quantity of ${item.title}`}
                                className="flex h-7 w-7 items-center justify-center text-[#111C28] hover:bg-[#EAF0F5]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-6 text-center font-mono text-xs tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                aria-label={`Increase quantity of ${item.title}`}
                                className="flex h-7 w-7 items-center justify-center text-[#111C28] hover:bg-[#EAF0F5]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-medium text-[#111C28] tabular-nums">
                              {formatCurrency(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer totals + promo */}
                <div className="border-t border-[#D6E0E9] bg-white p-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (TEJU10)"
                      aria-label="Promo code"
                      className="h-9 flex-1 rounded-md border border-[#D6E0E9] bg-[#F4F7FA]/60 px-3 text-xs uppercase text-[#111C28] placeholder:normal-case placeholder:text-[#4D5E70]/70 focus:border-[#111C28] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="h-9 rounded-md border border-[#111C28] px-3.5 text-xs font-medium text-[#111C28] transition-colors hover:bg-[#111C28] hover:text-white whitespace-nowrap shrink-0"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="mt-1.5 text-xs text-[#B91C1C]">{promoError}</p>
                  )}
                  {appliedPromo && promoObj && (
                    <div className="mt-2 flex items-center justify-between text-xs text-[#111C28]">
                      <span>
                        Code <span className="font-mono">{appliedPromo}</span>:{' '}
                        {promoObj.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAppliedPromo(null)}
                        className="text-[#4D5E70] underline hover:text-[#111C28]"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  <dl className="mt-4 space-y-1.5 text-xs tabular-nums">
                    <div className="flex justify-between text-[#4D5E70]">
                      <dt>Subtotal</dt>
                      <dd className="font-mono text-[#111C28]">
                        {formatCurrency(subtotal)}
                      </dd>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#0B6E99]">
                        <dt>Discount ({appliedPromo})</dt>
                        <dd className="font-mono">
                          -{formatCurrency(discountAmount)}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between text-[#4D5E70]">
                      <dt>Delivery</dt>
                      <dd className="font-mono text-[#111C28]">
                        {shippingFee === 0 ? 'Free' : formatCurrency(shippingFee)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-[#D6E0E9] pt-2.5 text-sm font-semibold text-[#111C28]">
                      <dt>Estimated total (INR)</dt>
                      <dd className="font-mono">{formatCurrency(total)}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setView('checkout')}
                    className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#0B6E99] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#085475]"
                  >
                    Proceed to checkout
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
