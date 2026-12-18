import { useEffect, useState } from 'react';
import { supabase } from '@/supabase';
import { isInStock } from '@/data/liveProducts';

type Review = {
  id: string;
  name: string;
  rating: number;
  review: string;
  photo_url: string | null;
};

export function NotifyMe() {
  const [show, setShow] = useState(!isInStock('sabudana-chakri'));
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email || ''));
    const t = window.setTimeout(() => setShow(!isInStock('sabudana-chakri')), 1500);
    return () => window.clearTimeout(t);
  }, []);

  if (!show) return null;

  const submit = async () => {
    const digits = phone.replace(/\D/g, '').slice(-10);
    if (digits.length !== 10) { setMsg('Please enter a valid 10 digit mobile number.'); return; }
    setMsg('Saving...');
    const { error } = await supabase.from('notify_requests').insert({
      product_slug: 'sabudana-chakri',
      phone: digits,
      email: email || null,
    });
    if (error) {
      setMsg(error.code === '23505'
        ? 'You are already registered. We will inform you on 【entity-WhatsApp¦canonical_name=WhatsApp】.'
        : 'Could not save: ' + error.message);
      return;
    }
    setMsg('Done. We will inform you on WhatsApp when Sabudana Chakri is back.');
    setPhone('');
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-4">
      <div className="rounded-[2rem] border border-forest/15 bg-white p-6 text-center shadow-sm">
        <h3 className="text-2xl font-black text-forest">Sabudana Chakri is Out of Stock</h3>
        <p className="mt-1 text-sm text-forest/70">Enter your mobile number, we will inform you on WhatsApp when it is back</p>
        {email && <p className="mt-1 text-sm font-bold text-forest">We will also inform you on {email}</p>}
        <div className="mx-auto mt-4 flex max-w-sm gap-2">
          <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            inputMode="numeric" placeholder="Mobile number"
            className="w-full rounded-full border border-forest/20 px-4 py-3 text-center font-bold outline-none focus:border-forest" />
          <button onClick={submit} className="whitespace-nowrap rounded-full bg-forest px-6 py-3 font-black text-white">Notify Me</button>
        </div>
        {msg && <p className="mt-3 text-sm font-bold text-forest">{msg}</p>}
      </div>
    </section>
  );
}

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [photo, setPhoto] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    supabase.from('reviews').select('*').eq('approved', true)
      .order('created_at', { ascending: false }).limit(20)
      .then(({ data }) => { if (data) setReviews(data as Review[]); });
  }, []);

  const submit = async () => {
    if (!name.trim() || !review.trim()) { setMsg('Please write your name and review.'); return; }
    setMsg('Sending...');
    const { error } = await supabase.from('reviews').insert({
      name: name.trim(),
      rating,
      review: review.trim(),
      photo_url: photo.trim() || null,
      approved: false,
    });
    if (error) { setMsg('Could not send. Please try again.'); return; }
    setMsg('Thank you. Your review will appear after approval.');
    setName(''); setReview(''); setPhoto(''); setRating(5);
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-8">
      <h3 className="text-center text-3xl font-black text-forest">Customer Reviews</h3>

      {reviews.length === 0 && (
        <p className="mt-3 text-center text-sm font-bold text-forest/70">No reviews yet. Be the first to review.</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {reviews.map((r) => (
          <div key={r.id} className="rounded-[2rem] border border-forest/15 bg-white p-5 shadow-sm">
            <p className="text-lg text-[#E8A020]">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p>
            <p className="mt-2 text-sm font-bold text-forest">{r.review}</p>
            <p className="mt-2 text-sm font-black text-forest/70">- {r.name}</p>
            {r.photo_url && <img src={r.photo_url} alt="Customer photo" className="mt-3 w-full rounded-3xl object-cover" />}
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-[2rem] border border-forest/15 bg-white p-6 shadow-sm">
        <h4 className="text-xl font-black text-forest">Write a Review</h4>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name"
          className="mt-4 w-full rounded-full border border-forest/20 px-4 py-3 font-bold outline-none focus:border-forest" />
        <div className="mt-3 flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} onClick={() => setRating(n)}
              className={'text-3xl ' + (n <= rating ? 'text-[#E8A020]' : 'text-forest/25')}>★</button>
          ))}
        </div>
        <textarea value={review} onChange={(e) => setReview(e.target.value)} placeholder="How was the taste?"
          className="mt-3 w-full rounded-3xl border border-forest/20 px-4 py-3 font-bold outline-none focus:border-forest" rows={3} />
        <input value={photo} onChange={(e) => setPhoto(e.target.value)} placeholder="Photo link (optional)"
          className="mt-3 w-full rounded-full border border-forest/20 px-4 py-3 font-bold outline-none focus:border-forest" />
        <button onClick={submit} className="mt-4 rounded-full bg-forest px-6 py-3 font-black text-white">Submit Review</button>
        {msg && <p className="mt-3 text-sm font-bold text-forest">{msg}</p>}
      </div>
    </section>
  );
}
