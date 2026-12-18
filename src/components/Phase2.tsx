import { useEffect, useState } from 'react';
import { supabase } from '@/supabase';
import { useCart } from '@/context/CartContext';
import { isInStock } from '@/data/liveProducts';

type Order = {
  order_id: string;
  customer_name: string;
  phone: string;
  items: string;
  total: number;
  status: string;
  created_at: string;
};

function slugFromName(name: string) {
  const n = name.toLowerCase();
  if (n.includes('chakri')) return 'sabudana-chakri';
  if (n.includes('katri')) return 'potato-katri';
  if (n.includes('chips')) return 'potato-chips';
  return '';
}

export function Reorder() {
  const cart = useCart();
  const [order, setOrder] = useState<Order | null>(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      const email = data.user?.email;
      if (!email) return;
      const { data: rows } = await supabase
        .from('orders')
        .select('*')
        .eq('email', email)
        .order('created_at', { ascending: false })
        .limit(1);
      if (rows && rows[0]) setOrder(rows[0] as Order);
    });
  }, []);

  if (!order) return null;

  const orderAgain = () => {
    const lines = (order.items || '').split('\n').map((l) => l.trim()).filter(Boolean);
    let added = 0;
    let skipped = '';
    lines.forEach((line, i) => {
      const m = line.match(/^(250g|500g|1kg) x([0-9]+)/);
      if (!m) return;
      const slug = slugFromName(lines[i - 1] || '');
      if (!slug) return;
      if (!isInStock(slug)) { skipped = lines[i - 1]; return; }
      for (let q = 0; q < parseInt(m[2]); q++) cart.add(slug, m[1] as never);
      added++;
    });
    setMsg(added
      ? 'Added to cart.' + (skipped ? ' ' + skipped + ' is out of stock right now.' : '')
      : 'These items are out of stock right now.');
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-4">
      <div className="rounded-[2rem] border border-forest/15 bg-white p-6 shadow-sm">
        <h3 className="text-2xl font-black text-forest">Your Last Order</h3>
        <p className="mt-1 text-sm text-forest/70">Order {order.order_id}</p>
        <pre className="mt-3 whitespace-pre-wrap font-sans text-sm font-bold text-forest">{order.items}</pre>
        <p className="mt-2 font-black text-forest">Total: Rs {order.total}</p>
        <button onClick={orderAgain} className="mt-4 rounded-full bg-forest px-6 py-3 font-black text-white">
          Order Again
        </button>
        {msg && <p className="mt-3 text-sm font-bold text-forest">{msg}</p>}
      </div>
    </section>
  );
}

export function OrderTracking() {
  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');
  const [order, setOrder] = useState<Order | null>(null);

  const track = async () => {
    setOrder(null);
    if (!orderId.trim() || phone.replace(/\D/g, '').length < 10) {
      setMsg('Please enter your Order ID and mobile number.');
      return;
    }
    setMsg('Checking...');
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('order_id', orderId.trim())
      .limit(1);
    if (error || !data || !data[0]) { setMsg('Order not found. Please check your Order ID and mobile number.'); return; }
    const row = data[0] as Order;
    const saved = (row.phone || '').replace(/\D/g, '').slice(-10);
    const entered = phone.replace(/\D/g, '').slice(-10);
    if (saved !== entered) { setMsg('Order not found. Please check your Order ID and mobile number.'); return; }
    setMsg('');
    setOrder(row);
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-4">
      <div className="rounded-[2rem] border border-forest/15 bg-white p-6 text-center shadow-sm">
        <h3 className="text-2xl font-black text-forest">Track Your Order</h3>
        <p className="mt-1 text-sm text-forest/70">Enter your Order ID and mobile number</p>
        <div className="mx-auto mt-4 flex max-w-md flex-col gap-2 sm:flex-row">
          <input value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="Order ID"
            className="w-full rounded-full border border-forest/20 px-4 py-3 text-center font-bold outline-none focus:border-forest" />
          <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" placeholder="Mobile number"
            className="w-full rounded-full border border-forest/20 px-4 py-3 text-center font-bold outline-none focus:border-forest" />
          <button onClick={track} className="whitespace-nowrap rounded-full bg-forest px-6 py-3 font-black text-white">Track</button>
        </div>
        {msg && <p className="mt-3 text-sm font-bold text-forest">{msg}</p>}
        {order && (
          <div className="mx-auto mt-4 max-w-md rounded-3xl bg-ivory p-4 text-left">
            <p className="font-black text-forest">
              {order.status === 'completed' ? 'Delivered' : order.status === 'cancelled' ? 'Cancelled' : order.status === 'out_for_delivery' ? 'Out for delivery' : order.status === 'preparing' ? 'Preparing your order' : 'Order received'}
            </p>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-sm font-bold text-forest">{order.items}</pre>
            <p className="mt-2 font-black text-forest">Total: Rs {order.total}</p>
          </div>
        )}
      </div>
    </section>
  );
}
