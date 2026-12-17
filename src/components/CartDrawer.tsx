import { useEffect, useState, type FormEvent } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { productName, useCart } from '@/context/CartContext';

// Replace with the Web3Forms access key created for hetdavegames@gmail.com
const WEB3FORMS_ACCESS_KEY = '03f21a8f-829b-4704-a9a7-0a9e9e2f3cec';

type Errors = { phone?: string; address?: string };

export default function CartDrawer() {
  const { items, isOpen, setOpen, add, remove, clear, count } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const e: Errors = {};
    const digits = phone.replace(/\D/g, '');
    const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(local)) e.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (address.trim().length < 10) e.address = 'Please enter your full delivery address.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (items.length === 0 || !validate()) return;
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'New order - Tulsis Home Kitchen',
          from_name: 'Tulsis Home Kitchen Website',
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          order: items.map((i) => `${productName(i.slug)} (${i.weight}) x ${i.qty}`).join(', '),
          payment: 'Cash on Delivery',
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        clear();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Cart">
      <div className="absolute inset-0 bg-forest/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-cream shadow-lift">
        <div className="flex items-center justify-between border-b border-forest/10 px-5 py-4">
          <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-forest">
            <ShoppingBag className="h-5 w-5" />
            Your Cart {count > 0 && <span className="text-sm text-forest/60">({count})</span>}
          </h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-forest transition-colors hover:bg-forest/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {status === 'success' ? (
            <div className="mt-10 text-center">
              <p className="font-serif text-xl font-semibold text-forest">Order received!</p>
              <p className="mt-2 text-sm text-forest/70">
                We will call you shortly on your phone number to confirm. Payment: Cash on Delivery.
              </p>
            </div>
          ) : items.length === 0 ? (
            <p className="mt-10 text-center text-sm text-forest/60">
              Your cart is empty. Add some snacks from the shop.
            </p>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={`${item.slug}-${item.weight}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-forest/10 bg-ivory px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-forest">{productName(item.slug)}</p>
                    <p className="text-xs text-turmeric-dark">
                      {item.weight} · Price to be updated
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => remove(item.slug, item.weight)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/20 text-forest hover:bg-forest/5"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-5 text-center text-sm font-semibold text-forest">{item.qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => add(item.slug, item.weight)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/20 text-forest hover:bg-forest/5"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() => {
                        for (let n = 0; n < item.qty; n++) remove(item.slug, item.weight);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-terracotta hover:bg-terracotta/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {items.length > 0 && status !== 'success' && (
            <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
              <div>
                <label htmlFor="cart-name" className="text-xs font-semibold text-forest">
                  Name (optional)
                </label>
                <input
                  id="cart-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm text-forest outline-none focus:border-forest"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="cart-phone" className="text-xs font-semibold text-forest">
                  Contact Number *
                </label>
                <input
                  id="cart-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`mt-1 w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-forest outline-none focus:border-forest ${
                    errors.phone ? 'border-terracotta' : 'border-forest/20'
                  }`}
                  placeholder="10-digit mobile number"
                />
                {errors.phone && <p className="mt-1 text-xs text-terracotta">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="cart-address" className="text-xs font-semibold text-forest">
                  Delivery Address *
                </label>
                <textarea
                  id="cart-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  className={`mt-1 w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-forest outline-none focus:border-forest ${
                    errors.address ? 'border-terracotta' : 'border-forest/20'
                  }`}
                  placeholder="House no, street, area, Nadiad"
                />
                {errors.address && <p className="mt-1 text-xs text-terracotta">{errors.address}</p>}
              </div>

              {status === 'error' && (
                <p className="rounded-xl bg-terracotta/10 px-3 py-2 text-xs text-terracotta-dark">
                  Something went wrong sending your order. Please call us instead: +91 94270 82805.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Place Order (Cash on Delivery)'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
