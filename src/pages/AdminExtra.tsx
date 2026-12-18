import { useEffect, useState } from 'react';
import { supabase } from '../supabase';

type Row = any;

export function ReviewsAdmin() {
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState('Loading...');
  const load = async () => {
    const { data, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false });
    if (error) { setMsg('Error: ' + error.message); return; }
    const list = (data || []).slice().sort((a: Row, b: Row) => Number(a.approved) - Number(b.approved));
    setRows(list);
    setMsg(list.length ? '' : 'No reviews yet.');
  };
  useEffect(() => { load(); }, []);
  const approve = async (r: Row, value: boolean) => {
    const { error } = await supabase.from('reviews').update({ approved: value }).eq('id', r.id);
    if (error) { setMsg('Error: ' + error.message); return; }
    load();
  };
  const remove = async (r: Row) => {
    if (!window.confirm('Delete this review?')) return;
    const { error } = await supabase.from('reviews').delete().eq('id', r.id);
    if (error) { setMsg('Error: ' + error.message); return; }
    load();
  };
  return (
    <div className="mt-5">
      <h2 className="text-xl font-black text-black">Reviews</h2>
      <p className="text-sm font-bold text-black/50">Pending reviews first. Approve to show on website.</p>
      {msg && <p className="mt-3 text-sm font-bold text-black/60">{msg}</p>}
      <div className="mt-4 grid gap-3">
        {rows.map((r) => (
          <div key={r.id} className="rounded-3xl border border-black/10 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-black text-black">{r.name}</span>
              <span className="text-sm font-black text-black">{'★'.repeat(Number(r.rating) || 0)}</span>
              <span className={r.approved ? 'rounded-full bg-black px-3 py-1 text-xs font-black text-white' : 'rounded-full border border-black/20 px-3 py-1 text-xs font-black text-black'}>{r.approved ? 'Approved' : 'Pending'}</span>
            </div>
            <p className="mt-2 text-sm font-bold text-black/70">{r.review}</p>
            {r.photo_url && <a href={r.photo_url} target="_blank" rel="noreferrer" className="mt-2 block text-sm font-black text-black underline">Open photo</a>}
            <div className="mt-3 flex flex-wrap gap-2">
              {!r.approved && <button onClick={() => approve(r, true)} className="rounded-full bg-black px-4 py-2 text-sm font-black text-white">Approve</button>}
              {r.approved && <button onClick={() => approve(r, false)} className="rounded-full border border-black/20 px-4 py-2 text-sm font-black text-black">Hide</button>}
              <button onClick={() => remove(r)} className="rounded-full border border-black/20 px-4 py-2 text-sm font-black text-black">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NotifyAdmin() {
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState('Loading...');
  const load = async () => {
    const { data, error } = await supabase.from('notify_requests').select('*').order('created_at', { ascending: false });
    if (error) { setMsg('Error: ' + error.message); return; }
    setRows(data || []);
    setMsg(data && data.length ? '' : 'No notify requests yet.');
  };
  useEffect(() => { load(); }, []);
  const remove = async (r: Row) => {
    if (!window.confirm('Delete this notify request?')) return;
    const { error } = await supabase.from('notify_requests').delete().eq('id', r.id);
    if (error) { setMsg('Error: ' + error.message); return; }
    load();
  };
  return (
    <div className="mt-5">
      <h2 className="text-xl font-black text-black">Notify Me</h2>
      <p className="text-sm font-bold text-black/50">People waiting for out of stock items.</p>
      {msg && <p className="mt-3 text-sm font-bold text-black/60">{msg}</p>}
      <div className="mt-4 grid gap-3">
        {rows.map((r) => (
          <div key={r.id} className="rounded-3xl border border-black/10 bg-white p-4 shadow-sm">
            <p className="font-black text-black">{r.phone}</p>
            <p className="text-sm font-bold text-black/60">{r.product_slug || ''}</p>
            {r.email && <p className="text-sm font-bold text-black/60">{r.email}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={'https://wa.me/91' + String(r.phone).replace(/\D/g, '').slice(-10)} target="_blank" rel="noreferrer" className="rounded-full bg-black px-4 py-2 text-sm font-black text-white">WhatsApp</a>
              <button onClick={() => remove(r)} className="rounded-full border border-black/20 px-4 py-2 text-sm font-black text-black">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CustomersAdmin() {
  const [list, setList] = useState<any[]>([]);
  const [msg, setMsg] = useState('Loading...');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any>(null);
  useEffect(() => {
    supabase.from('orders').select('*').order('created_at', { ascending: false }).then(({ data, error }) => {
      if (error) { setMsg('Error: ' + error.message); return; }
      const map = new Map<string, any>();
      (data || []).forEach((o: any) => {
        const phone = String(o.phone || '').replace(/[^0-9]/g, '').slice(-10);
        const key = phone || o.email || o.order_id;
        if (!map.has(key)) map.set(key, { name: o.customer_name || 'Customer', phone, email: o.email || '', orders: 0, total: 0, cancelled: 0, last: o.created_at, first: o.created_at, history: [] });
        const c = map.get(key);
        c.history.push(o);
        c.first = o.created_at;
        if (o.status === 'cancelled') c.cancelled++;
        else { c.orders++; c.total += Number(o.total) || 0; }
        if (!c.email && o.email) c.email = o.email;
        if (c.name === 'Customer' && o.customer_name) c.name = o.customer_name;
      });
      const arr = Array.from(map.values()).sort((a, b) => b.total - a.total);
      setList(arr);
      setMsg(arr.length ? '' : 'No customers yet.');
    });
  }, []);
  const shown = list.filter((c) => (c.name + c.phone + c.email).toLowerCase().includes(search.toLowerCase()));
  const deleteOrder = async (o: any) => {
    if (!window.confirm('Delete order ' + o.order_id + ' from the database? This cannot be undone.')) return;
    const { error } = o.id
      ? await supabase.from('orders').delete().eq('id', o.id)
      : await supabase.from('orders').delete().eq('order_id', o.order_id);
    if (error) { alert('Could not delete: ' + error.message); return; }
    const fix = (c: any) => {
      const history = c.history.filter((x: any) => x.order_id !== o.order_id);
      return { ...c, history, orders: history.filter((x: any) => x.status !== 'cancelled').length, cancelled: history.filter((x: any) => x.status === 'cancelled').length, total: history.filter((x: any) => x.status !== 'cancelled').reduce((a: number, x: any) => a + (Number(x.total) || 0), 0), last: history[0]?.created_at, first: history[history.length - 1]?.created_at };
    };
    setList((prev) => prev.map((c) => c.history.some((x: any) => x.order_id === o.order_id) ? fix(c) : c).filter((c) => c.history.length > 0));
    setSelected((prev: any) => prev ? fix(prev) : prev);
  };
  if (selected) {
    const c = selected;
    const names = ['Potato Chips', 'Potato Katri', 'Sabudana Chakri'];
    const fav = names.map((n) => ({ n, count: c.history.filter((o: any) => o.status !== 'cancelled' && (o.items || '').includes(n)).length })).filter((x) => x.count > 0).sort((a, b) => b.count - a.count);
    const addresses = Array.from(new Set(c.history.map((o: any) => ((o.address || '') + ' - ' + (o.pincode || '')).trim()).filter((x: string) => x.length > 3)));
    return (
      <div className="mt-5">
        <button onClick={() => setSelected(null)} className="rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-black text-black">Back to Customers</button>
        <div className="mt-4 rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-black text-black">{c.name}</h2>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-black text-green-800">Rs {c.total}</span>
          </div>
          <p className="mt-1 text-sm font-bold text-black/70">{c.phone}</p>
          {c.email && <p className="text-sm text-black/50">{c.email}</p>}
          <div className="mt-3 flex gap-2">
            <a href={'tel:' + c.phone} className="flex-1 rounded-full border border-black/15 bg-white px-3 py-2.5 text-center text-sm font-black text-black">Call</a>
            <a target="_blank" href={'https://wa.me/91' + c.phone} className="flex-1 rounded-full bg-black px-3 py-2.5 text-center text-sm font-black text-white">WhatsApp</a>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="rounded-3xl border border-black/10 bg-white p-4"><p className="text-xs font-bold uppercase text-black/40">Total Orders</p><p className="mt-1 text-3xl font-black text-black">{c.orders}</p></div>
          <div className="rounded-3xl border border-black/10 bg-white p-4"><p className="text-xs font-bold uppercase text-black/40">Total Spent</p><p className="mt-1 text-3xl font-black text-black">Rs {c.total}</p></div>
          <div className="rounded-3xl border border-black/10 bg-white p-4"><p className="text-xs font-bold uppercase text-black/40">Average Order</p><p className="mt-1 text-3xl font-black text-black">Rs {c.orders ? Math.round(c.total / c.orders) : 0}</p></div>
          <div className="rounded-3xl border border-black/10 bg-white p-4"><p className="text-xs font-bold uppercase text-black/40">Cancelled</p><p className="mt-1 text-3xl font-black text-black">{c.cancelled}</p></div>
        </div>
        <p className="mt-3 text-sm font-bold text-black/60">First order {c.first ? new Date(c.first).toLocaleDateString('en-IN') : ''} • Last order {c.last ? new Date(c.last).toLocaleDateString('en-IN') : ''}</p>
        {fav.length > 0 && (
          <div className="mt-3 rounded-3xl border border-black/10 bg-white p-4">
            <p className="font-black text-black">Most Ordered</p>
            {fav.map((f) => <p key={f.n} className="mt-1 text-sm font-bold text-black/70">{f.n} - {f.count} orders</p>)}
          </div>
        )}
        {addresses.length > 0 && (
          <div className="mt-3 rounded-3xl border border-black/10 bg-white p-4">
            <p className="font-black text-black">Addresses</p>
            {addresses.map((a: string) => <p key={a} className="mt-1 text-sm font-bold text-black/70">{a}</p>)}
          </div>
        )}
        <h3 className="mt-6 text-xl font-black text-black">Order History</h3>
        <div className="mt-3 space-y-3">
          {c.history.map((o: any) => (
            <div key={o.id || o.order_id} className="rounded-3xl border border-black/10 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-black text-black">{o.order_id}</p>
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-black text-black">{o.status === 'pending' ? 'NEW ORDER' : o.status === 'preparing' ? 'PREPARING' : o.status === 'out_for_delivery' ? 'OUT FOR DELIVERY' : o.status === 'cancelled' ? 'CANCELLED' : 'DELIVERED'}</span>
              </div>
              <p className="mt-1 text-xs text-black/50">{o.created_at ? new Date(o.created_at).toLocaleString('en-IN') : ''}</p>
              <pre className="mt-3 whitespace-pre-wrap rounded-2xl border border-black/10 bg-white px-4 py-3 font-sans text-sm font-semibold text-black">{o.items}</pre>
              <p className="mt-2 text-sm text-black/60">{o.address} - {o.pincode}</p>
              <p className="mt-1 text-sm text-black">Subtotal Rs {o.subtotal} • Delivery {o.delivery} • <b>Total Rs {o.total}</b></p>
              <button onClick={() => deleteOrder(o)} className="mt-3 w-full rounded-full border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-black text-red-700">Delete Order</button>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="mt-5">
      <h2 className="text-xl font-black text-black">Customers</h2>
      <p className="text-sm text-black/50">{list.length} customers from all orders. Tap a customer to see full history.</p>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name / mobile / email" className="mt-3 w-full rounded-full border border-black/15 bg-white px-4 py-2.5 text-sm font-bold outline-none" />
      {msg && <p className="mt-3 text-sm font-bold text-black/60">{msg}</p>}
      <div className="mt-4 space-y-3">
        {shown.map((c) => (
          <div key={c.phone + c.email} onClick={() => setSelected(c)} className="cursor-pointer rounded-3xl border border-black/10 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-black text-black">{c.name}</p>
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-black text-green-800">Rs {c.total}</span>
            </div>
            <p className="mt-1 text-sm font-bold text-black/70">{c.phone}</p>
            {c.email && <p className="text-sm text-black/50">{c.email}</p>}
            <p className="mt-1 text-xs font-bold text-black/50">{c.orders} orders • Last order {c.last ? new Date(c.last).toLocaleDateString('en-IN') : ''}</p>
            <p className="mt-2 text-xs font-black text-black/40">Tap to see history</p>
          </div>
        ))}
      </div>
    </div>
  );
}
