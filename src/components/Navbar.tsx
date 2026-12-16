import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL } from '@/data/products';
import { useCart } from '@/context/CartContext';

type NavItem = {
  label: string;
  to: string;
  hash?: string;
};

const NAV_LINKS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/', hash: 'why-choose-us' },
  { label: 'Contact', to: '/', hash: 'contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const cart = useCart();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  const goToSection = (item: NavItem) => {
    setOpen(false);
    const scroll = () => {
      const el = document.getElementById(item.hash!);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else navigate(item.to);
    };
    if (location.pathname !== item.to) {
      navigate(item.to, { state: { scrollTo: item.hash } });
    } else {
      scroll();
    }
  };

  const isHashItem = (item: NavItem) => Boolean(item.hash);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-forest text-white">
        <p className="mx-auto max-w-6xl px-4 py-2 text-center text-[11px] font-medium tracking-[0.18em] uppercase sm:text-xs">
          Free home delivery in Nadiad city only.
        </p>
      </div>

      <nav className="border-b border-forest/10 bg-ivory/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="font-serif text-lg font-semibold tracking-wide text-forest sm:text-xl">
            TULSI GRUH UDHYOG
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) =>
              isHashItem(link) ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => goToSection(link)}
                  className="relative cursor-pointer text-sm font-medium text-forest/80 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-turmeric after:transition-all hover:text-forest hover:after:w-full"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`relative text-sm font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-turmeric after:transition-all hover:after:w-full ${
                    location.pathname === link.to
                      ? 'text-forest after:w-full'
                      : 'text-forest/80 hover:text-forest hover:after:w-full'
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
            <button
              type="button"
              aria-label={`Open cart, ${cart.count} items`}
              onClick={() => cart.setOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-forest transition-colors hover:bg-forest/5"
            >
              <ShoppingBag className="h-5 w-5" />
              {cart.count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-[10px] font-bold text-white">
                  {cart.count}
                </span>
              )}
            </button>
            <a
              href={PHONE_TEL}
              className="flex items-center gap-2 rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark"
            >
              <Phone className="h-4 w-4" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-forest transition-colors hover:bg-forest/5 md:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-forest/10 bg-ivory md:hidden">
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) =>
                isHashItem(link) ? (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => goToSection(link)}
                    className="block w-full rounded-lg px-3 py-2.5 text-left text-base font-medium text-forest/85 transition-colors hover:bg-forest/5 hover:text-forest"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-forest/5 ${
                      location.pathname === link.to ? 'text-forest' : 'text-forest/85 hover:text-forest'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  cart.setOpen(true);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-forest px-4 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
              >
                <ShoppingBag className="h-4 w-4" />
                View Cart {cart.count > 0 && `(${cart.count})`}
              </button>
              <a
                href={PHONE_TEL}
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-terracotta px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
