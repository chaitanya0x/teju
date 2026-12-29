import { useMemo, useState, type FormEvent } from 'react';
import { Check, ChevronDown, MapPin, Search } from 'lucide-react';
import { FAQS, STOCKISTS } from '../data/catalog';

interface WholesaleAndStockistsProps {
  onNotify: (message: string) => void;
}

const VENUE_TYPES = ['All', 'Grocery', 'Cafe', 'Restaurant', 'General Store'] as const;

export function WholesaleAndStockists({
  onNotify,
}: WholesaleAndStockistsProps) {
  const [cityQuery, setCityQuery] = useState('');
  const [venueType, setVenueType] = useState<(typeof VENUE_TYPES)[number]>('All');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  // Wholesale form state
  const [businessName, setBusinessName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [accountType, setAccountType] = useState('Cafe / Coffee Shop');
  const [monthlyCases, setMonthlyCases] = useState('10–25 cases');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const filteredStockists = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    return STOCKISTS.filter((store) => {
      const matchesType = venueType === 'All' || store.type === venueType;
      if (!matchesType) return false;
      if (!q) return true;
      return (
        store.name.toLowerCase().includes(q) ||
        store.city.toLowerCase().includes(q) ||
        store.neighborhood.toLowerCase().includes(q) ||
        store.address.toLowerCase().includes(q)
      );
    });
  }, [cityQuery, venueType]);

  function handleWholesaleSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError('');

    if (!businessName.trim() || !contactName.trim() || !email.trim()) {
      setFormError('Please fill in your business name, contact name, and email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid work email address.');
      return;
    }

    const refId = `WS-${String(Math.floor(2100 + Math.random() * 7800))}`;
    setSubmittedRef(refId);
    onNotify(`Wholesale inquiry ${refId} sent for ${businessName.trim()}.`);
  }

  return (
    <section id="wholesale" className="border-b border-[#D6E0E9]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Find Teju retail stockists */}
          <div id="find-us" className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.06em] text-[#4D5E70]">
              Retail stockists
            </p>
            <h2
              className="mt-1 font-display font-bold tracking-[-0.02em] text-[#111C28]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}
            >
              Find Teju near you
            </h2>

            <div className="mt-6 flex flex-col gap-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4D5E70]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={cityQuery}
                  onChange={(e) => setCityQuery(e.target.value)}
                  placeholder="Search city, neighborhood, or shop"
                  aria-label="Search retail stockists"
                  className="h-10 w-full rounded-md border border-[#D6E0E9] bg-white pl-9 pr-4 text-sm text-[#111C28] placeholder:text-[#4D5E70]/70 focus:border-[#111C28] focus:outline-none"
                />
              </div>

              <div
                role="group"
                aria-label="Filter locations by venue type"
                className="flex flex-wrap items-center gap-1.5"
              >
                {VENUE_TYPES.map((type) => {
                  const active = venueType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setVenueType(type)}
                      aria-pressed={active}
                      className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#111C28] text-white'
                          : 'border border-[#D6E0E9] bg-white text-[#4D5E70] hover:border-[#111C28] hover:text-[#111C28]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 divide-y divide-[#D6E0E9] border-y border-[#D6E0E9]">
              {filteredStockists.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#4D5E70]">
                  No stockists matched &ldquo;{cityQuery}&rdquo;. Request Teju at
                  your neighborhood shop via the wholesale form.
                </div>
              ) : (
                filteredStockists.map((store) => (
                  <div
                    key={store.id}
                    className="flex items-start justify-between gap-4 py-4"
                  >
                    <div className="space-y-1">
                      <p className="font-display text-base font-semibold text-[#111C28]">
                        {store.name}
                      </p>
                      <p className="flex items-center gap-1.5 text-xs text-[#4D5E70]">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          {store.address} · {store.neighborhood}
                        </span>
                      </p>
                      <p className="text-xs text-[#4D5E70]">{store.stockNote}</p>
                    </div>
                    <div className="text-right text-xs text-[#4D5E70] shrink-0">
                      <p className="font-medium text-[#111C28]">{store.type}</p>
                      <p className="mt-0.5 tabular-nums">{store.city}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right: Wholesale inquiry form */}
          <div className="rounded-lg border border-[#D6E0E9] bg-white p-6 sm:p-8 lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.06em] text-[#4D5E70]">
              Cafes, restaurants &amp; grocers
            </p>
            <h2
              className="mt-1 font-display font-bold tracking-[-0.02em] text-[#111C28]"
              style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
            >
              Stock Teju wholesale
            </h2>
            <p className="mt-2 text-sm text-[#4D5E70]">
              Minimum 10 mixed crates across Mango &amp; Orange in Small (250 ml)
              or Large (300 ml) bottles. Chilled display support available.
            </p>

            {submittedRef ? (
              <div className="mt-6 rounded-md border border-[#D6E0E9] bg-[#F4F7FA] p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#111C28]">
                  <Check className="h-4 w-4 text-[#0B6E99]" strokeWidth={2.5} />
                  <span>Inquiry received · Ref {submittedRef}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4D5E70]">
                  Thanks, {contactName}. Our Eluru team (
                  <a
                    href="mailto:tejugandikota37@gmail.com"
                    className="font-medium text-[#0B6E99] underline underline-offset-2"
                  >
                    tejugandikota37@gmail.com
                  </a>
                  ) will reply to{' '}
                  <span className="font-medium text-[#111C28]">{email}</span>{' '}
                  within one business day with distributor pricing and delivery
                  details.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setBusinessName('');
                    setContactName('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="mt-4 inline-flex min-h-[38px] items-center rounded-md border border-[#111C28] px-4 py-1.5 text-xs font-medium text-[#111C28] transition-colors hover:bg-[#111C28] hover:text-white"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleWholesaleSubmit}
                className="mt-6 space-y-4"
                noValidate
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ws-business"
                      className="block text-xs font-medium text-[#111C28]"
                    >
                      Business name
                    </label>
                    <input
                      id="ws-business"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Sri Lakshmi Cool Drinks"
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D6E0E9] bg-[#F4F7FA]/50 px-3 text-sm text-[#111C28] placeholder:text-[#4D5E70]/60 focus:border-[#111C28] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="ws-contact"
                      className="block text-xs font-medium text-[#111C28]"
                    >
                      Your name
                    </label>
                    <input
                      id="ws-contact"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Srinivas Rao"
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D6E0E9] bg-[#F4F7FA]/50 px-3 text-sm text-[#111C28] placeholder:text-[#4D5E70]/60 focus:border-[#111C28] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ws-email"
                    className="block text-xs font-medium text-[#111C28]"
                  >
                    Work email
                  </label>
                  <input
                    id="ws-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="orders@yourshop.in"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#D6E0E9] bg-[#F4F7FA]/50 px-3 text-sm text-[#111C28] placeholder:text-[#4D5E70]/60 focus:border-[#111C28] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ws-type"
                      className="block text-xs font-medium text-[#111C28]"
                    >
                      Venue type
                    </label>
                    <select
                      id="ws-type"
                      value={accountType}
                      onChange={(e) => setAccountType(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D6E0E9] bg-[#F4F7FA]/50 px-3 text-sm text-[#111C28] focus:border-[#111C28] focus:bg-white focus:outline-none"
                    >
                      <option>Cafe / Coffee Shop</option>
                      <option>Restaurant / Bar</option>
                      <option>Independent Grocery</option>
                      <option>Office / Hospitality</option>
                      <option>Regional Distributor</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ws-volume"
                      className="block text-xs font-medium text-[#111C28]"
                    >
                      Estimated monthly volume
                    </label>
                    <select
                      id="ws-volume"
                      value={monthlyCases}
                      onChange={(e) => setMonthlyCases(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D6E0E9] bg-[#F4F7FA]/50 px-3 text-sm text-[#111C28] focus:border-[#111C28] focus:bg-white focus:outline-none"
                    >
                      <option>10–25 crates</option>
                      <option>26–60 crates</option>
                      <option>60+ crates / bulk</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ws-notes"
                    className="block text-xs font-medium text-[#111C28]"
                  >
                    Message (optional)
                  </label>
                  <textarea
                    id="ws-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred flavors, delivery city, or sample request"
                    className="mt-1.5 w-full rounded-md border border-[#D6E0E9] bg-[#F4F7FA]/50 p-3 text-sm text-[#111C28] placeholder:text-[#4D5E70]/60 focus:border-[#111C28] focus:bg-white focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#111C28] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0B6E99]"
                >
                  Request wholesale pricing
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Clean FAQ accordion */}
        <div className="mt-16 border-t border-[#D6E0E9] pt-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.06em] text-[#4D5E70]">
                Common questions
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#111C28]">
                Good to know
              </h3>
            </div>

            <div className="divide-y divide-[#D6E0E9] border-y border-[#D6E0E9] lg:col-span-8">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-[#111C28] transition-colors hover:text-[#0B6E99]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#4D5E70] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 pr-8 text-sm leading-relaxed text-[#4D5E70]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
