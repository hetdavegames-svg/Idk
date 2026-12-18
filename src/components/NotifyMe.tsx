import { useEffect, useState } from 'react';
import { supabase } from '@/supabase';
export default function NotifyMe({ productName, productSlug }: { productName: string; productSlug?: string }) {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.email) setEmail(data.user.email);
    });
  }, []);
  async function submit() {
    if (!/^[0-9]{10}$/.test(phone.trim())) { setError('Enter your 10-digit mobile number.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError('Enter a valid email address.'); return; }
    if (!consent) { setError('Please tick the checkbox to continue.'); return; }
    setError(''); setSending(true);
    const slug = productSlug || (productName.toLowerCase().includes('chakri') ? 'sabudana-chakri' : productName.toLowerCase().includes('katri') ? 'potato-katri' : 'potato-chips');
    const { error: saveError } = await supabase.from('notify_requests').insert({ product_slug: slug, phone: phone.trim(), email: email.trim() || null });
    if (saveError && saveError.code !== '23505') { setError('Could not save. Please try again.'); setSending(false); return; }
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ access_key: '03f21a8f-829b-4704-a9a7-0a9e9e2f3cec', subject: 'Notify Me - ' + productName, product: productName, phone: phone.trim(), email: email.trim(), consent: 'Yes, allow emails and WhatsApp messages' }) });
      if (!res.ok) throw new Error('failed');
      setDone(true);
    } catch { setError('Something went wrong. Please try again.'); }
    setSending(false);
  }
  if (done) return <p className="mt-5 rounded-full bg-green-100 px-4 py-3 text-center text-sm font-bold text-green-800">We will notify you</p>;
  if (!open) return <button type="button" onClick={() => setOpen(true)} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white">Out of Stock - Notify Me</button>;
  return (
    <div className="mt-5 space-y-2 rounded-2xl border border-forest/15 bg-white p-4 text-left">
      <p className="text-sm font-bold text-forest">Out of Stock</p>
      <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" placeholder="Mobile number" className="w-full rounded-xl border border-forest/20 px-3 py-2.5 text-sm outline-none focus:border-forest" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email address" className="w-full rounded-xl border border-forest/20 px-3 py-2.5 text-sm outline-none focus:border-forest" />
      <label className="flex items-start gap-2 text-xs text-forest/80"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />Allow us to send you emails and WhatsApp messages</label>
      {error && <p className="rounded-xl bg-yellow-100 px-3 py-2 text-xs font-semibold text-yellow-800">{error}</p>}
      <button type="button" disabled={sending} onClick={submit} className="w-full rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{sending ? 'Sending...' : 'Notify Me'}</button>
    </div>
  );
}
