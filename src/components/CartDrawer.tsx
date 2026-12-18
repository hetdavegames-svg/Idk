import { PRICE_MAP } from '@/data/liveProducts';
import { supabase } from '../supabase';
import { useEffect, useState, type FormEvent } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { productName, useCart } from '@/context/CartContext';

// Replace with the Web3Forms access key created for hetdavegames@gmail.com
const WEB3FORMS_ACCESS_KEY = '03f21a8f-829b-4704-a9a7-0a9e9e2f3cec';

type Errors = { phone?: string; address?: string; pincode?: string };

export default function CartDrawer() {
  const { items, isOpen, setOpen, add, remove, clear, count } = useCart();
  const [name, setName] = useState('');
  const [giftReceipt, setGiftReceipt] = useState<'none' | 'digital' | 'physical'>('none');
  const [giftEmail, setGiftEmail] = useState('');
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [step, setStep] = useState(1);
  useEffect(() => {
    const apply = (user: any) => {
      (window as any).__userEmail = user?.email || '';
      setAuthEmail(user?.email || '');
      if (user?.email) setStep((prev) => (prev === 1 ? 2 : prev));
      if (user?.email) {
        setCheckoutEmail(user.email);
        const em = document.querySelector<HTMLInputElement>('input[type="email"]');
        if (em) { em.readOnly = true; em.style.background = '#f0fdf4'; }
      }
      const nm = user?.user_metadata?.full_name || user?.user_metadata?.name || '';
      if (nm) { setName(nm); }
    };
    supabase.auth.getSession().then(({ data }) => apply(data.session?.user));
    const { data } = supabase.auth.onAuthStateChange((_e, session) => apply(session?.user));
    const lock = setInterval(() => {
      const em = document.querySelector<HTMLInputElement>('input[type="email"]');
      const ue = (window as any).__userEmail;
      if (em && ue) { em.readOnly = true; em.style.background = '#f0fdf4'; em.style.color = '#14532d'; em.style.fontWeight = '700'; }
    }, 400);
    return () => { data.subscription.unsubscribe(); clearInterval(lock); };
  }, []);

  useEffect(() => {
    const btn = Array.from(document.querySelectorAll('button')).find((b) => /Place Order|Confirm Order|Complete Order/.test(b.textContent || ''));
    if (!btn) return;
    const handler = (e: Event) => {
      if (!(window as any).__userEmail) { e.preventDefault(); e.stopPropagation(); alert('Please login with Google to place your order.'); supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } }); return; }
      const nameLabel = Array.from(document.querySelectorAll('label')).find((l) => (l.textContent || '').trim().startsWith('Name'));
      const nameField = (nameLabel?.parentElement?.querySelector('input') || Array.from(document.querySelectorAll('input')).find((f) => /name/i.test(f.placeholder || ''))) as HTMLInputElement | undefined;
      if (nameField && !nameField.value.trim()) { e.preventDefault(); e.stopPropagation(); alert('Name is compulsory. Please enter your name.'); nameField.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(checkoutEmail.trim())) { e.preventDefault(); e.stopPropagation(); alert('Email is compulsory. Please enter your email address.'); document.querySelector<HTMLInputElement>('input[type="email"]')?.focus(); return; }
      const now = new Date();
      const date = now.getFullYear().toString() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
      const code = Math.random().toString(36).slice(2, 6).toUpperCase();
      const orderId = 'THK-' + date + '-' + code;
      (window as any).__orderId = orderId;
      const box = document.getElementById('order-id-display');
      if (box) box.textContent = 'Your Order ID: ' + orderId;
      const fields = Array.from(document.querySelectorAll('input, textarea')) as (HTMLInputElement | HTMLTextAreaElement)[];
      const find = (words: string[]) => fields.find((f) => words.some((w) => ((f.getAttribute('placeholder') || '') + ' ' + (f.getAttribute('name') || '')).toLowerCase().includes(w)))?.value || '';
      const text = document.body.innerText;
      const start = text.indexOf('Your Cart');
      const end = text.indexOf('Packed in transparent');
      const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
      const items: string[] = [];
      lines.forEach((l, i) => { if (/^(250g|500g|1kg) x[0-9]+ =/.test(l)) items.push((lines[i - 1] || '') + '\n' + l); });
      const details = items.join('\n\n') || 'Order items';
      const lineVal = (label: string) => { const i = lines.lastIndexOf(label); return i >= 0 ? (lines[i + 1] || '') : ''; };
      
      fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: 'service_xm8l3uq',
          template_id: 'template_2vm29le',
          user_id: 'EpLukE1jLuOhArDmk',
          template_params: {
            to_email: checkoutEmail.trim(),
            customer_name: find(['name']) || 'Customer',
            order_id: orderId,
            order_details: details,
            subtotal: lineVal('Subtotal').replace(/[^0-9]/g, ''),
            delivery: lineVal('Delivery'),
            total: lineVal('Total (Cash on Delivery)').replace(/[^0-9]/g, ''),
            receipt_type: giftReceipt === 'physical' ? 'Physical (Free)' : giftReceipt === 'digital' ? 'Digital (Free)' : 'No receipt',
            address: find(['address', 'area', 'landmark']),
            phone: find(['phone', 'mobile', 'number']),
          },
        }),
      }).catch(() => {});
      supabase.from('orders').insert({
        order_id: orderId,
        customer_name: find(['name']),
        phone: find(['phone', 'mobile', 'number']),
        email: checkoutEmail.trim(),
        address: find(['address', 'area', 'landmark']),
        pincode: (document.getElementById('cart-pincode') as HTMLInputElement | null)?.value || '',
        items: details,
        subtotal: parseInt(lineVal('Subtotal').replace(/[^0-9]/g, '')) || 0,
        delivery: lineVal('Delivery'),
        total: parseInt(lineVal('Total (Cash on Delivery)').replace(/[^0-9]/g, '')) || 0,
        receipt_type: giftReceipt,
        status: 'pending',
      }).then(() => {});

    };
    btn.addEventListener('click', handler, true);
    return () => btn.removeEventListener('click', handler, true);
  }, [checkoutEmail, giftReceipt]);

  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [pinBad, setPinBad] = useState(false);
  const [pinChecking, setPinChecking] = useState(false);
  const [pinVerified, setPinVerified] = useState(false);
  useEffect(() => {
    setPinVerified(false); if (!/^[1-8][0-9]{5}$/.test(pincode)) { setPinBad(false); setPinChecking(false); return; } setPinChecking(true);
    const t = window.setTimeout(() => {
      fetch('https://api.postalpincode.in/pincode/' + pincode)
        .then((r) => r.json())
        .then((d) => { const ok = d && d[0]?.Status === 'Success'; setPinBad(!ok); setPinVerified(!!ok); setPinChecking(false); })
        .catch(() => { setPinBad(false); setPinVerified(true); setPinChecking(false); });
    }, 150);
    return () => window.clearTimeout(t);
  }, [pincode]);
  const deliveryCharge = /^[1-8][0-9]{5}$/.test(pincode.trim()) && !['387001','387002'].includes(pincode.trim()) ? 70 : 0;
  const PRICE = PRICE_MAP;
  const subtotal = items.reduce((sum, i) => sum + (PRICE[i.slug]?.[i.weight] ?? 0) * i.qty, 0);
  const total = subtotal + deliveryCharge;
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
    if (!/^[1-8][0-9]{5}$/.test(pincode.trim())) e.pincode = 'Please enter a valid Indian pincode.';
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
          access_key: WEB3FORMS_ACCESS_KEY, order_id: (window as any).__orderId || '',  receipt_type: giftReceipt === 'physical' ? 'Physical (Free)' : giftReceipt === 'digital' ? 'Digital (Free)' : 'No receipt', receipt_email: giftReceipt === 'digital' ? checkoutEmail : '', customer_email: checkoutEmail, 
          subject: 'New order - Tulsis Home Kitchen',
          from_name: 'Tulsis Home Kitchen Website',
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
            pincode: pincode.trim(),
            delivery_charge: deliveryCharge === 0 ? 'Free' : '₹70',
            subtotal: 'Rs ' + subtotal,
            total: 'Rs ' + total,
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
      <button type="button" onClick={() => { setOpen(false); window.location.href = '/'; }} className="mx-4 mt-3 block w-[calc(100%-2rem)] rounded-full bg-forest px-5 py-2.5 text-center text-sm font-bold text-white">Return to Home</button>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {status === 'success' ? (
            <div className="mt-10 text-center">
              <p className="font-serif text-xl font-semibold text-forest">Order received!</p>
              <p className="mt-2 text-sm text-forest/70">
                We will call you shortly on your phone number to confirm. Payment: Cash on Delivery.</p><p ref={(el) => { if (el && !el.dataset.started) { el.dataset.started = '1'; let n = 3; el.textContent = 'Redirecting in ' + n + '...'; const t = window.setInterval(() => { n -= 1; if (n <= 0) { window.clearInterval(t); window.location.href = '/'; } else { el.textContent = 'Redirecting in ' + n + '...'; } }, 1000); } }} className="mt-4 text-sm font-semibold text-forest">Redirecting in 3...</p><p className="hidden">
              </p>
            </div>
          ) : items.length === 0 ? (
            <p className="mt-10 text-center text-sm text-forest/60">
              Your cart is empty. Add some snacks from the shop.
            </p>
          ) : (
            <ul className="space-y-3">
{[...new Set(items.map((i) => i.slug))].map((slug) => (
<li key={slug} className="rounded-2xl border border-forest/10 bg-ivory px-4 py-3">
<p className="text-sm font-bold text-forest">{productName(slug)}</p>
{items.filter((i) => i.slug === slug).map((item) => (
<div key={item.weight} className="mt-2 flex items-center justify-between gap-2">
<span className="text-sm font-semibold text-forest">{item.weight} x{item.qty} = ₹{(PRICE[item.slug]?.[item.weight] ?? 0) * item.qty}</span>
<div className="flex items-center gap-2">
<button type="button" aria-label="Decrease quantity" onClick={() => remove(item.slug, item.weight)} className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/20 text-forest hover:bg-forest/5"><Minus className="h-3.5 w-3.5" /></button>
<span className="w-5 text-center text-sm font-semibold text-forest">{item.qty}</span>
<button type="button" aria-label="Increase quantity" onClick={() => add(item.slug, item.weight)} className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/20 text-forest hover:bg-forest/5"><Plus className="h-3.5 w-3.5" /></button>
<button type="button" aria-label="Remove item" onClick={() => { for (let n = 0; n < item.qty; n++) remove(item.slug, item.weight); }} className="flex h-8 w-8 items-center justify-center rounded-full text-terracotta hover:bg-terracotta/10"><Trash2 className="h-4 w-4" /></button>
</div>
</div>
))}
</li>
))}
</ul>
          )}

          {items.length > 0 && status !== 'success' && (
            <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate><style>{`@keyframes tulsiMarquee { from { transform: translate3d(0,0,0); } to { transform: translate3d(-50%,0,0); } }`}</style><div id="tulsi-marquee" className="mb-3 overflow-hidden whitespace-nowrap rounded-full bg-[#14532d] py-2.5 text-sm font-extrabold tracking-wide text-[#fff7e6]"><div className="inline-block whitespace-nowrap" style={{ animation: 'tulsiMarquee 38s linear infinite', willChange: 'transform' }}>{'Packed in transparent polythene \u2022 No printed packing \u2022 Free receipt \u2022 Cash on Delivery \u2022 '.repeat(4)}</div></div>
              <div className="flex items-center text-[11px] font-extrabold">
                {['Login', 'Address', 'Payment', 'Summary'].map((label, i) => (
                  <>
                    <span key={label} className={step === i + 1 ? 'whitespace-nowrap rounded-full bg-black px-2.5 py-1 text-white' : step > i + 1 ? 'whitespace-nowrap text-black' : 'whitespace-nowrap text-black/35'}>{i + 1}. {label}{step > i + 1 ? ' ✓' : ''}</span>
                    {i < 3 && <span key={label + '-line'} className={'mx-1.5 h-[3px] flex-1 rounded-full transition-colors duration-500 ' + (step > i + 1 ? 'bg-black' : 'bg-black/10')} />}
                  </>
                ))}
              </div>
<div className={step === 1 ? "space-y-4" : "hidden"}>              <div>
        {!authEmail && (<button type="button" onClick={() => supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } })} className="mb-3 w-full rounded-2xl bg-[#14532d] px-4 py-3 text-sm font-black text-[#fff7e6] shadow">G&nbsp; Continue with Google to place order</button>)}<p id="order-id-display" className="mb-2 text-xs font-semibold text-forest/60">Note: Your Order ID will be emailed to you.</p><label className="text-sm font-bold text-forest">Email *</label>
        {authEmail ? (<div className="mt-1 w-full rounded-2xl border border-green-700 bg-green-50 px-4 py-3 text-sm font-bold text-green-900">🔒 {authEmail}</div>) : (<div className="mt-1 w-full rounded-2xl border border-dashed border-green-700 bg-[#fff7e6] px-4 py-3 text-center text-sm font-bold text-green-900">Login first to place your order</div>)}
        <p className="mt-1 text-xs text-forest/60">Your Order ID and order details will be emailed here.</p>
      </div>
{authEmail && <button type="button" onClick={() => setStep(2)} className="w-full rounded-full bg-[#14532d] px-5 py-3 text-sm font-black text-[#fff7e6]">Continue to Address →</button>}</div><div className={step === 2 ? "space-y-4" : "hidden"}>              <div>
                <label htmlFor="cart-name" className="text-xs font-semibold text-forest">
                  Name *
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

              <div>
<label htmlFor="cart-pincode" className="text-xs font-semibold text-forest">Pincode *</label>
<input id="cart-pincode" value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g,'').slice(0,6))} inputMode="numeric" className="mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm text-forest outline-none focus:border-forest" placeholder="387001" />
{errors.pincode && <p className="mt-1 text-xs font-bold text-red-600">{errors.pincode}</p>}
{(pinBad || (pincode.length === 6 && !/^[1-8][0-9]{5}$/.test(pincode))) && <p className="mt-1 text-xs font-bold text-red-600">Please enter a valid Indian pincode.</p>}
{!pinBad && /^[1-8][0-9]{5}$/.test(pincode.trim()) && deliveryCharge === 70 && <p className="mt-2 rounded-xl bg-yellow-100 px-3 py-2 text-xs font-semibold text-yellow-800">Warning: Delivery charges +₹70</p>}
{!pinBad && /^[1-8][0-9]{5}$/.test(pincode.trim()) && deliveryCharge === 0 && <p className="mt-2 rounded-xl bg-green-100 px-3 py-2 text-xs font-semibold text-green-800">Free delivery for this pincode</p>}
</div>
<button type="button" onClick={() => { if (!name.trim()) return alert('Name is compulsory.'); if (phone.replace(/\D/g, '').length !== 10) return alert('Please enter a 10-digit mobile number.'); if (!address.trim()) return alert('Delivery address is compulsory.'); if (pinChecking) return; if (pinBad || !/^[1-8][0-9]{5}$/.test(pincode.trim())) return alert('Please enter a valid Indian pincode.'); setStep(3); }} disabled={pinChecking || (pincode.length === 6 && !pinVerified && !pinBad)} className="w-full rounded-full bg-[#14532d] px-5 py-3 text-sm font-black text-[#fff7e6] disabled:opacity-50">{(pinChecking || (pincode.length === 6 && !pinVerified && !pinBad)) ? 'Verifying pincode...' : 'Continue to Payment →'}</button></div><div className={step === 3 ? "space-y-4" : "hidden"}><div className="rounded-2xl border-2 border-green-700 bg-green-50 p-4"><p className="text-sm font-black text-green-900">💵 Cash on Delivery</p><p className="mt-1 text-xs text-green-800">Pay in cash when your order arrives. No online payment needed.</p></div>      <div className="rounded-2xl border border-forest/15 bg-white p-4">
        <p className="text-sm font-black text-forest">Receipt</p>
        <p className="mt-1 text-xs text-forest/60">Receipt is always free. Physical receipt will be visible through the packing.</p>
        <label className="mt-3 flex items-center gap-2 text-sm"><input type="radio" name="gift" checked={giftReceipt === 'none'} onChange={() => setGiftReceipt('none')} />No receipt needed</label>
        <label className="mt-2 flex items-center gap-2 text-sm"><input type="radio" name="gift" checked={giftReceipt === 'digital'} onChange={() => setGiftReceipt('digital')} />Digital receipt - <b className="text-green-700">Free</b><span className="text-forest/60">(will be emailed)</span></label>
        {giftReceipt === 'digital' && <input type="email" required value={giftEmail} onChange={(e) => setGiftEmail(e.target.value)} placeholder="Email for receipt" className="mt-2 w-full rounded-xl border border-forest/20 px-3 py-2.5 text-sm outline-none focus:border-forest" />}
        <label className="mt-2 flex items-center gap-2 text-sm"><input type="radio" name="gift" checked={giftReceipt === 'physical'} onChange={() => setGiftReceipt('physical')} />Physical receipt - <b className="text-green-700">Free</b><span className="text-forest/60">(printed, inside the packet)</span></label>
      </div>
<div className="flex gap-2"><button type="button" onClick={() => setStep(2)} className="rounded-full border border-forest/25 px-5 py-3 text-sm font-bold text-forest">← Back</button><button type="button" onClick={() => setStep(4)} className="flex-1 rounded-full bg-[#14532d] px-5 py-3 text-sm font-black text-[#fff7e6]">Continue to Summary →</button></div></div><div className={step === 4 ? "space-y-4" : "hidden"}><div className="rounded-2xl border border-forest/15 bg-white p-4 text-sm text-forest space-y-1"><p className="font-black">Deliver to</p><p>{name} • {phone}</p><p className="text-forest/70">{address} - {pincode}</p><p className="text-forest/70">Email: {authEmail}</p><p className="text-forest/70">Payment: Cash on Delivery • Receipt: {giftReceipt}</p></div><button type="button" onClick={() => setStep(3)} className="rounded-full border border-forest/25 px-5 py-2.5 text-sm font-bold text-forest">← Back</button><div className="rounded-2xl border border-forest/15 bg-ivory px-4 py-3 text-sm text-forest">
<p className="flex justify-between"><span>Subtotal</span><span>₹{subtotal}</span></p>
<p className="mt-1 flex justify-between"><span>Delivery</span><span>{pincode.trim().length < 6 ? 'Enter pincode' : deliveryCharge === 0 ? 'Free' : '+₹70'}</span></p>
{!pinBad && /^[1-8][0-9]{5}$/.test(pincode.trim()) && deliveryCharge === 70 && <p className="mt-2 rounded-xl bg-yellow-100 px-3 py-2 text-xs font-semibold text-yellow-800">Warning: Delivery charges +₹70 added</p>}
<p className="mt-2 flex justify-between border-t border-forest/15 pt-2 font-bold"><span>Total (Cash on Delivery)</span><span>₹{total}</span></p>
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
</div>            </form>
          )}
        </div>
      </div>
    </div>
  );
}
