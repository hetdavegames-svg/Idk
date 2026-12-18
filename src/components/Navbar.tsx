import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Languages, Menu, MessageCircle, Phone, ShoppingBag, Store, User, X } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL } from '@/data/products';
import { useCart } from '@/context/CartContext';
import Logo from '@/components/Logo';

type NavItem = {
  label: string;
  to: string;
  hash?: string;
};

const NAV_LINKS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Account', to: '/account' },
  { label: 'About', to: '/', hash: 'why-choose-us' },
  { label: 'Contact', to: '/', hash: 'contact' },
];


function isGujarati() {
  return document.cookie.includes('googtrans=/en/gu');
}

function toggleTranslate() {
  const target = isGujarati() ? '/en/en' : '/en/gu';
  document.cookie = 'googtrans=' + target + '; path=/';
  document.cookie = 'googtrans=' + target + '; path=/; domain=' + window.location.hostname;
  window.location.reload();
}

function TranslateButton() {
  return (
    <button type="button" onClick={toggleTranslate} translate="no" className="notranslate flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-forest/25 px-2.5 text-[11px] font-bold text-forest transition-colors hover:bg-forest/5 sm:px-3 sm:text-xs">
      <Languages className="h-4 w-4" />
      {isGujarati() ? 'English' : 'ગુજરાતી'}
    </button>
  );
}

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
    <>
      <header className="sticky top-0 z-50">
        <div className="bg-forest text-white">
          <p className="mx-auto max-w-6xl px-4 py-2 text-center text-[11px] font-medium tracking-[0.18em] uppercase sm:text-xs">
            Free delivery in hot areas of Nadiad - Vaniawad, Santram and Kishan Samosa Lane.
          </p>
        </div>

        <nav className="border-b border-forest/10 bg-ivory/95 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <Link to="/" className="flex items-center gap-2.5">
              <Logo className="h-10 w-10" />
              <span className="font-serif text-base font-semibold tracking-wide text-forest sm:text-xl">
                TULSI'S HOME KITCHEN
              </span>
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
              <TranslateButton />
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

            <div className="flex items-center gap-1 md:hidden">
              <TranslateButton />
              <button
                type="button"
                aria-label={`Open cart, ${cart.count} items`}
                onClick={() => cart.setOpen(true)}
                className="relative flex h-10 w-10 items-center justify-center rounded-lg text-forest transition-colors hover:bg-forest/5"
              >
                <ShoppingBag className="h-5 w-5" />
                {cart.count > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-terracotta text-[9px] font-bold text-white">
                    {cart.count}
                  </span>
                )}
              </button>
              <button
                type="button"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-forest transition-colors hover:bg-forest/5"
              >
                {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {open && (
            <div className="border-t border-forest/10 bg-ivory md:hidden">
              <div className="space-y-1 px-4 py-4 pb-24">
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

      <BottomTabBar />
    </>
  );
}

function BottomTabBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = useCart();

  const tabs: { label: string; icon: typeof Home; active: boolean; onClick: () => void }[] = [
    {
      label: 'Home',
      icon: Home,
      active: location.pathname === '/',
      onClick: () => {
        navigate('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      label: 'Shop',
      icon: Store,
      active: location.pathname === '/shop',
      onClick: () => navigate('/shop'),
    },
    {
      label: 'Cart',
      icon: ShoppingBag,
      active: false,
      onClick: () => cart.setOpen(true),
    },
    {
      label: 'Account',
      icon: User,
      active: location.pathname === '/account',
      onClick: () => navigate('/account'),
    },
    {
      label: 'Contact',
      icon: MessageCircle,
      active: false,
      onClick: () => {
        if (location.pathname !== '/') {
          navigate('/', { state: { scrollTo: 'contact' } });
        } else {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
    },
  ];

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 rounded-full border border-white/50 bg-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl backdrop-saturate-150 md:hidden">
      <div className="grid grid-cols-5">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            onClick={tab.onClick}
            className={`relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium transition-colors ${
              tab.active ? 'text-forest' : 'text-forest/55'
            }`}
          >
            <tab.icon className="h-5 w-5" />
            {tab.label === 'Cart' && cart.count > 0 && (
              <span className="absolute top-1 right-1/4 flex h-4 w-4 items-center justify-center rounded-full bg-terracotta text-[9px] font-bold text-white">
                {cart.count}
              </span>
            )}
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
