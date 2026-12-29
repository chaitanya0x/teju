import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { readStorage, writeStorage } from '../utils/storage';

interface FooterProps {
  onNotify: (message: string) => void;
}

const NEWSLETTER_KEY = 'teju_newsletter_email';

export function Footer({ onNotify }: FooterProps) {
  const [savedEmail, setSavedEmail] = useState<string>(() =>
    readStorage<string>(NEWSLETTER_KEY, ''),
  );
  const [emailInput, setEmailInput] = useState('');
  const [error, setError] = useState('');

  function handleSubscribe(event: FormEvent) {
    event.preventDefault();
    setError('');
    const trimmed = emailInput.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email address.');
      return;
    }
    setSavedEmail(trimmed);
    writeStorage(NEWSLETTER_KEY, trimmed);
    setEmailInput('');
    onNotify('Subscribed to seasonal drops from Teju.');
  }

  return (
    <footer className="bg-[#111C28] text-[#F4F7FA]">
      <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-3xl font-bold tracking-tight text-white"
            >
              Teju
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F4F7FA]/75">
              Chilled Mango and Orange sparkling soft drinks crafted in Eluru,
              Andhra Pradesh, India. Small (250 ml) ₹30 and Large (300 ml) ₹50.
            </p>

            {savedEmail ? (
              <p className="mt-6 flex items-center gap-2 text-xs text-[#F4F7FA]/85">
                <Check className="h-4 w-4 text-[#0B6E99]" strokeWidth={2.5} />
                <span>You&apos;re on the list ({savedEmail}).</span>
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-6 max-w-sm"
                noValidate
              >
                <label
                  htmlFor="footer-email"
                  className="block text-xs font-medium text-[#F4F7FA]/80"
                >
                  Seasonal flavor drops &amp; restock notes
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="footer-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="you@example.com"
                    className="h-10 flex-1 rounded-md border border-white/20 bg-white/5 px-3 text-sm text-white placeholder:text-white/40 focus:border-[#0B6E99] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-md bg-[#0B6E99] px-4 text-sm font-medium text-white transition-colors hover:bg-[#085475] whitespace-nowrap shrink-0"
                  >
                    Join
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-1.5 text-xs text-[#F87171]">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 md:pl-8">
            <div>
              <p className="text-xs font-medium text-[#F4F7FA]/55">Shop</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#F4F7FA]/85">
                <li>
                  <a href="#flavors" className="hover:text-white">
                    Mango &amp; Orange Bottles
                  </a>
                </li>
                <li>
                  <a href="#pack" className="hover:text-white">
                    Build a 6-Pack
                  </a>
                </li>
                <li>
                  <a href="#find-us" className="hover:text-white">
                    Store Locator
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-[#F4F7FA]/55">Company</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#F4F7FA]/85">
                <li>
                  <a href="#craft" className="hover:text-white">
                    Our Craft
                  </a>
                </li>
                <li>
                  <a href="#wholesale" className="hover:text-white">
                    Wholesale
                  </a>
                </li>
                <li>
                  <a href="#top" className="hover:text-white">
                    Back to top
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-[#F4F7FA]/55">Contact</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#F4F7FA]/85">
                <li>
                  <a
                    href="mailto:tejugandikota37@gmail.com"
                    className="hover:text-white underline-offset-4 hover:underline"
                  >
                    tejugandikota37@gmail.com
                  </a>
                </li>
                <li>Eluru, Andhra Pradesh, India</li>
                <li>@tejudrinks</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#F4F7FA]/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Teju Beverage Co. All rights reserved.</p>
          <p>Demo storefront · Sample catalog and retail locations</p>
        </div>
      </div>
    </footer>
  );
}
