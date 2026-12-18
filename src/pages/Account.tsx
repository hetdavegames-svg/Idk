import { useEffect, useState } from 'react';
import { supabase } from '@/supabase';
import { useCart } from '@/context/CartContext';
import { isInStock } from '@/data/liveProducts';
import { OrderTracking } from '@/components/Phase2';

type Order = any;

function slugFromName(name: string) {
  const n = (name || '').toLowerCase();
  if (n.includes('chakri')) return 'sabudana-chakri';
  if (n.includes('katri')) return 'potato-katri';
  if (n.includes('chips')) return 'potato-chips';
  return '';
}

export default function Account() {
  const cart = useCart();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [msg, setMsg] = useState('');
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [done, setDone] = useState<Record<string, string>>({});

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      setUser(data.user || null);
      setLoading(false);
      const email = data.user?.email;
      if (!email) return;
      const { data: rows, error } = await supabase.from('orders').select('*').eq('email', email).order('created_at', { ascending: false });
      if (error) { setMsg('Could not load orders: ' + error.message); return; }
      setOrders(rows || []);
    });
  }, []);

  const login = () => supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + '/account' } });
  const logout = async () => { await supabase.auth.signOut(); window.location.href = '/'; };

  const orderAgain = (order: Order) => {
    const lines = (order.items || '').split('\n').map((l: string) => l.trim()).filter(Boolean);
    let added = 0;
    let skipped = '';
    lines.forEach((line: string, i: number) => {
      const m = line.match(/^(250g|500g|1kg) x([0-9]+)/);
      if (!m) return;
      const slug = slugFromName(lines[i - 1] || '');
      if (!slug) return;
      if (!isInStock(slug)) { skipped = lines[i - 1]; return; }
      for (let q = 0; q < parseInt(m[2]); q++) cart.add(slug, m[1] as never);
      added++;
    });
    setDone({ ...done, [order.order_id]: added ? 'Added to cart.' + (skipped ? ' ' + skipped + ' is out of stock right now.' : '') : 'These items are out of stock right now.' });
  };

  const sendReview = async (order: Order) => {
    const rating = ratings[order.order_id] || 0;
    if (!rating) { setDone({ ...done, [order.order_id]: 'Please select stars first.' }); return; }
    const text = (texts[order.order_id] || '').trim();
    const name = order.customer_name || user?.user_metadata?.full_name || 'Customer';
    const { error } = await supabase.from('reviews').insert({ name, rating, review: text || ('Rated ' + rating + ' out of 5'), photo_url: null, approved: false });
    setDone({ ...done, [order.order_id]: error ? 'Could not send rating. Please try again.' : 'Thank you. Your rating will appear after approval.' });
  };

  if (loading) return <section className="mx-auto max-w-3xl px-4 py-16 text-center"><p className="font-black text-forest">Loading...</p></section>;

  if (!user) return (
    <section className="mx-auto max-w-md px-4 pt-16 pb-44 text-center">
      <h1 className="text-3xl font-black text-forest">My Account</h1>
      <p className="mt-2 text-sm font-bold text-forest/70">Login first to see your orders, track them, order again and give ratings.</p>
      <button onClick={login} className="mt-5 rounded-full bg-forest px-6 py-3 font-black text-white">Continue with Google</button>
      <OrderTracking />
    </section>
  );

  return (
    <section className="mx-auto max-w-3xl px-4 pt-8 pb-44">
      <div className="rounded-[2rem] border border-forest/15 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-black text-forest">My Account</h1>
        <p className="mt-1 text-sm font-bold text-forest/70">{user.user_metadata?.full_name || ''}</p>
        <p className="text-sm font-bold text-forest/70">{user.email}</p>
        <button onClick={logout} className="mt-4 rounded-full border border-forest/25 px-5 py-2 text-sm font-black text-forest">Logout</button>
      </div>
      <h2 className="mt-8 text-2xl font-black text-forest">My Orders</h2>
      {msg && <p className="mt-3 text-sm font-bold text-forest">{msg}</p>}
      {orders.length === 0 && !msg && <p className="mt-3 text-sm font-bold text-forest/70">No orders yet on this account.</p>}
      <div className="mt-4 grid gap-4">
        {orders.map((order) => (
          <div key={order.order_id} className="rounded-[2rem] border border-forest/15 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-black text-forest">Order {order.order_id}</p>
              <span className="rounded-full bg-ivory px-3 py-1 text-xs font-black text-forest">{order.status === 'completed' ? 'Delivered' : order.status === 'cancelled' ? 'Cancelled' : order.status === 'out_for_delivery' ? 'Out for delivery' : order.status === 'preparing' ? 'Preparing your order' : 'Order received'}</span>
            </div>
            {order.created_at && <p className="mt-1 text-xs font-bold text-forest/60">{new Date(order.created_at).toLocaleString()}</p>}
            <pre className="mt-3 whitespace-pre-wrap font-sans text-sm font-bold text-forest">{order.items}</pre>
            <p className="mt-2 font-black text-forest">Total: Rs {order.total}</p>
            {order.status !== 'cancelled' && <button onClick={() => orderAgain(order)} className="mt-4 rounded-full bg-forest px-6 py-3 font-black text-white">Order Again</button>}
            {order.status === 'completed' && (
              <div className="mt-5 rounded-3xl bg-ivory p-4">
                <p className="font-black text-forest">Rate this order</p>
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} onClick={() => setRatings({ ...ratings, [order.order_id]: n })} className={(ratings[order.order_id] || 0) >= n ? 'text-3xl text-forest' : 'text-3xl text-forest/25'}>★</button>
                  ))}
                </div>
                <textarea value={texts[order.order_id] || ''} onChange={(e) => setTexts({ ...texts, [order.order_id]: e.target.value })} rows={2} placeholder="Write your review (optional)" className="mt-3 w-full rounded-2xl border border-forest/20 px-4 py-3 text-sm font-bold outline-none focus:border-forest" />
                <button onClick={() => sendReview(order)} className="mt-3 rounded-full bg-forest px-6 py-3 font-black text-white">Send Rating</button>
              </div>
            )}
            {done[order.order_id] && <p className="mt-3 text-sm font-bold text-forest">{done[order.order_id]}</p>}
          </div>
        ))}
      </div>
      <div className="mt-8"><OrderTracking /></div>
    </section>
  );
}
