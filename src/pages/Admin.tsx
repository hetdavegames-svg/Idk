
import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { ReviewsAdmin, NotifyAdmin, CustomersAdmin } from './AdminExtra';
const ADMIN_EMAIL = 'hetdavegames@gmail.com';
type Row = any;
export default function Admin() {
  const [user, setUser] = useState<any>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState('');
  const [tab, setTab] = useState('stats');
  const [orders, setOrders] = useState<Row[]>([]);
  const [orderView, setOrderView] = useState('active');
  const [search, setSearch] = useState('');
  const [dashProducts, setDashProducts] = useState<Row[]>([]);
  const [confetti, setConfetti] = useState(false); // ADMIN CRAZY V2
  const loadOrders = async () => { const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false }); if (error) setMsg('Orders error: ' + error.message); if (data) setOrders(data); const pr = await supabase.from('products').select('*'); if (pr.data) setDashProducts(pr.data); };
  const fulfill = async (o: Row) => { const { error } = await supabase.from('orders').update({ status: 'completed' }).eq('id', o.id); setMsg(error ? 'Error: ' + error.message : 'Order ' + o.order_id + ' completed and moved to History.'); setConfetti(true); window.setTimeout(() => setConfetti(false), 1800); loadOrders(); };
  const setStatus = async (o: Row, status: string) => { if (status === 'cancelled' && !window.confirm('Cancel order ' + o.order_id + '?')) return; const { error } = await supabase.from('orders').update({ status }).eq('id', o.id); setMsg(error ? 'Error: ' + error.message : 'Order ' + o.order_id + ' status: ' + status); loadOrders(); };
  const load = async () => {
    const { data } = await supabase.from('products').select('*').order('sort_order');
    if (data) setRows(data);
  };
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    load();
    loadOrders();
    return () => data.subscription.unsubscribe();
  }, []);
  const set = (i: number, key: string, value: any) => setRows((r) => r.map((row, n) => n === i ? { ...row, [key]: value } : row));
  const setPrice = (i: number, w: string, value: string) => setRows((r) => r.map((row, n) => n === i ? { ...row, prices: { ...row.prices, [w]: Number(value) || 0 } } : row));
  const save = async (row: Row) => {
    const payload = { slug: row.slug.trim(), name: row.name.trim(), description: row.description || '', image_url: row.image_url || '', prices: row.prices, in_stock: row.in_stock, sort_order: Number(row.sort_order) || 0 };
    const res = row.id ? await supabase.from('products').update(payload).eq('id', row.id) : await supabase.from('products').insert(payload);
    setMsg(res.error ? 'Error: ' + res.error.message : 'Saved: ' + row.name + '. Website refresh karo, badlai gayu hashe.');
    load();
  };
  const remove = async (row: Row) => {
    if (!confirm('Delete ' + row.name + '?')) return;
    if (row.id) await supabase.from('products').delete().eq('id', row.id);
    setMsg('Deleted: ' + row.name);
    load();
  };
  const upload = async (i: number, row: Row, file: File) => {
    const path = row.slug + '-' + Date.now() + '.' + (file.name.split('.').pop() || 'jpg');
    const { error } = await supabase.storage.from('product-images').upload(path, file, { upsert: true });
    if (error) { setMsg('Photo error: ' + error.message); return; }
    const { data } = supabase.storage.from('product-images').getPublicUrl(path);
    set(i, 'image_url', data.publicUrl);
    setMsg('Photo upload thai gayo. Have Save dabavje.');
  };
  const addNew = () => setRows((r) => [...r, { slug: 'new-item-' + Date.now(), name: 'New Item', description: '', image_url: '', prices: { '250g': 0, '500g': 0, '1kg': 0 }, in_stock: true, sort_order: r.length + 1 }]);
  if (!user) return (<div className="mx-auto max-w-md px-4 py-16 text-center"><h1 className="font-serif text-3xl font-bold text-black">Admin Panel</h1><p className="mt-2 text-sm text-black/60">Login first with the owner Google account.</p><button onClick={() => supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + '/admin' } })} className="mt-6 w-full rounded-full bg-[#14532d] px-5 py-3 font-black text-[#fff7e6]">G&nbsp; Continue with Google</button></div>);
  if (user.email !== ADMIN_EMAIL) return (<div className="mx-auto max-w-md px-4 py-16 text-center"><h1 className="font-serif text-3xl font-bold text-black">Access Denied</h1><p className="mt-2 text-sm text-black/60">This panel is only for the owner. You are logged in as {user.email}.</p><button onClick={() => supabase.auth.signOut()} className="mt-6 rounded-full border border-forest/25 px-5 py-2.5 font-bold text-black">Logout</button></div>);
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 pb-44">
      <div className="flex items-center justify-between"><h1 className="font-serif text-3xl font-bold text-black">Admin Panel</h1><a href="/" className="text-sm font-bold text-green-800">← Website</a></div>
      <p className="mt-1 text-sm text-black/60">Logged in as {user.email}. Change anything and press Save.</p>
      {msg && <p className="mt-4 rounded-2xl bg-green-100 px-4 py-3 text-sm font-bold text-green-900">{msg}</p>}

      
      <style>{`body{background:#ffffff!important} body{background:#ffffff} h1,h2{color:#111!important} .bg-white{background:#fff!important;border:1px solid #e5e5e5!important;color:#111!important;box-shadow:0 1px 3px rgba(0,0,0,.05)} input,textarea,select{background:#fff!important;color:#111!important;border-color:#ddd!important} .text-black{color:#111!important}`}</style>
      {confetti && <div className="pointer-events-none fixed inset-0 z-[60] flex items-start justify-center pt-24 text-4xl"><span className="animate-bounce">🎉 ✨ 🟢 🟣 ✨ 🎉</span></div>}
      {tab === 'stats' && (() => {
        const today = new Date().toDateString();
        const todays = orders.filter((o) => new Date(o.created_at).toDateString() === today);
        const pending = orders.filter((o) => o.status === 'pending');
        const rev = (list: Row[]) => list.reduce((a, o) => a + (o.total || 0), 0);
        const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); const list = orders.filter((o) => new Date(o.created_at).toDateString() === d.toDateString()); return { label: d.toLocaleDateString('en-IN', { weekday: 'short' }), total: rev(list), count: list.length }; });
        const max = Math.max(...days.map((d) => d.total), 1);
        const names = ['Potato Chips', 'Potato Katri', 'Sabudana Chakri'];
        const top = names.map((n) => ({ n, c: orders.filter((o) => (o.items || '').includes(n)).length })).sort((a, b) => b.c - a.c)[0];
        const low = dashProducts.filter((x) => x.in_stock === false || x.stock === 0);
        const card = 'rounded-3xl border border-black/10 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]';
        const num = 'mt-1 text-4xl font-black tracking-tight text-black';
        return (
          <div className="mt-6">
            {pending.length > 0 && <div className="mb-4 animate-pulse rounded-full border border-black bg-black px-4 py-2 text-center text-sm font-black text-white">● {pending.length} NEW PENDING ORDER{pending.length > 1 ? 'S' : ''}</div>}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <div className={card}><p className="text-xs font-bold uppercase tracking-wider text-black/40">Today's Orders</p><p className={num}>{todays.length}</p></div>
              <div className={card}><p className="text-xs font-bold uppercase tracking-wider text-black/40">Pending</p><p className={num}>{pending.length}</p></div>
              <div className={card}><p className="text-xs font-bold uppercase tracking-wider text-black/40">Today's Revenue</p><p className={num}>₹{rev(todays)}</p></div>
              <div className={card}><p className="text-xs font-bold uppercase tracking-wider text-black/40">Total Revenue</p><p className={num}>₹{rev(orders)}</p></div>
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className={card}>
                <p className="text-sm font-black text-black">Last 7 Days Sales</p>
                <div className="mt-4 flex h-32 items-end gap-2">
                  {days.map((d) => (
                    <div key={d.label} className="flex flex-1 flex-col items-center gap-1">
                      <span className="text-[10px] font-bold text-black">{d.total ? '₹' + d.total : ''}</span>
                      <div className="w-full rounded-t-md bg-black" style={{ height: Math.max(6, (d.total / max) * 90) + 'px' }} />
                      <span className="text-[10px] font-bold text-black/40">{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className={card}>
                <p className="text-sm font-black text-black">Top Product</p>
                <p className="mt-2 text-3xl font-black tracking-tight text-black">{top && top.c ? top.n : 'No orders yet'}</p>
                <p className="text-sm text-black/50">{top && top.c ? top.c + ' orders' : ''}</p>
                {low.length > 0 && <p className="mt-4 rounded-2xl border border-orange-200 bg-orange-50 px-3 py-2 text-sm font-black text-orange-700">⚠ Out of stock: {low.map((x) => x.name).join(', ')}</p>}
              </div>
            </div>
          </div>
        );
      })()}
      <div className="fixed bottom-4 left-1/2 z-50 flex h-12 w-[94vw] justify-between md:w-max -translate-x-1/2 items-center gap-1 rounded-full border border-white/60 bg-white/30 p-1.5 shadow-[0_8px_32px_rgba(20,83,45,0.25),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl backdrop-saturate-150 md:static md:mx-auto md:mt-5 md:w-fit md:translate-x-0">
        <button onClick={() => { setTab('stats'); loadOrders(); }} className={tab === 'stats' ? 'rounded-full bg-white/70 h-9 whitespace-nowrap px-1 text-[11px] font-black text-black shadow backdrop-blur-md' : 'rounded-full h-9 whitespace-nowrap px-1 text-[11px] font-bold text-black/60'}>Stats</button>
        <button onClick={() => setTab('products')} className={tab === 'products' ? 'rounded-full bg-white/70 h-9 whitespace-nowrap px-1 text-[11px] font-black text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_10px_rgba(20,83,45,0.18)] backdrop-blur-md' : 'rounded-full h-9 whitespace-nowrap px-1 text-[11px] font-bold text-black/60'}>Products</button>
        <button onClick={() => { setTab('orders'); loadOrders(); }} className={tab === 'orders' ? 'rounded-full bg-white/70 h-9 whitespace-nowrap px-1 text-[11px] font-black text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_10px_rgba(20,83,45,0.18)] backdrop-blur-md' : 'rounded-full h-9 whitespace-nowrap px-1 text-[11px] font-bold text-black/60'}>Orders ({orders.filter((o) => o.status === 'pending').length})</button>
        <button onClick={() => setTab('reviews')} className={tab === 'reviews' ? 'rounded-full bg-white/70 h-9 whitespace-nowrap px-1 text-[11px] font-black text-black shadow backdrop-blur-md' : 'rounded-full h-9 whitespace-nowrap px-1 text-[11px] font-bold text-black/60'}>Reviews</button>
        <button onClick={() => setTab('notify')} className={tab === 'notify' ? 'rounded-full bg-white/70 h-9 whitespace-nowrap px-1 text-[11px] font-black text-black shadow backdrop-blur-md' : 'rounded-full h-9 whitespace-nowrap px-1 text-[11px] font-bold text-black/60'}>Notify</button>
        <button onClick={() => setTab('customers')} className={tab === 'customers' ? 'rounded-full bg-white/70 h-9 whitespace-nowrap px-1 text-[11px] font-black text-black shadow backdrop-blur-md' : 'rounded-full h-9 whitespace-nowrap px-1 text-[11px] font-bold text-black/60'}>Customers</button>
      </div>
      {tab === 'orders' && (
        <div className="mt-5">
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setOrderView('active')} className={orderView === 'active' ? 'rounded-full bg-black px-4 py-2 text-sm font-black text-white' : 'rounded-full border border-forest/25 px-4 py-2 text-sm font-bold text-black'}>Active Orders</button>
            <button onClick={() => setOrderView('completed')} className={orderView === 'completed' ? 'rounded-full bg-black px-4 py-2 text-sm font-black text-white' : 'rounded-full border border-forest/25 px-4 py-2 text-sm font-bold text-black'}>History</button>
            <button onClick={loadOrders} className="rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-bold text-black">Refresh</button><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Order ID / mobile / name" className="w-full min-w-0 flex-1 rounded-full sm:w-auto sm:min-w-52 px-4 py-2 text-sm font-semibold outline-none" />
          </div>
          <div className="mt-4 space-y-4">
            {orders.filter((o) => (orderView === 'active' ? ['pending', 'preparing', 'out_for_delivery'].includes(o.status) : ['completed', 'cancelled'].includes(o.status)) && (o.order_id + o.phone + o.customer_name).toLowerCase().includes(search.toLowerCase())).length === 0 && <p className="rounded-2xl bg-white px-4 py-6 text-center text-sm font-bold text-black/60">{orderView === 'active' ? 'No active orders. All orders are completed.' : 'No completed orders yet.'}</p>}
            {orders.filter((o) => (orderView === 'active' ? ['pending', 'preparing', 'out_for_delivery'].includes(o.status) : ['completed', 'cancelled'].includes(o.status)) && (o.order_id + o.phone + o.customer_name).toLowerCase().includes(search.toLowerCase())).map((o) => (
              <div key={o.id} className="rounded-3xl border border-forest/15 bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-black text-black">{o.order_id}</p>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-black text-yellow-800">{o.status === 'pending' ? 'NEW ORDER' : o.status === 'preparing' ? 'PREPARING' : o.status === 'out_for_delivery' ? 'OUT FOR DELIVERY' : o.status === 'cancelled' ? 'CANCELLED' : 'DELIVERED'}</span>
                </div>
                <p className="mt-1 text-xs text-black/60">{new Date(o.created_at).toLocaleString('en-IN')}</p>
                <pre className="mt-3 whitespace-pre-wrap rounded-2xl bg-white px-4 py-3 font-sans text-sm font-semibold text-black">{o.items}</pre>
                <div className="mt-3 space-y-1 text-sm text-black">
                  <p><b>{o.customer_name}</b> • <a href={'tel:' + o.phone} className="font-bold text-green-800">{o.phone}</a></p>
                  <p className="text-black/60">{o.address} - {o.pincode}</p>
                  <p className="text-black/60">{o.email} • Receipt: {o.receipt_type}</p>
                  <p>Subtotal ₹{o.subtotal} • Delivery {o.delivery} • <b>Total ₹{o.total}</b></p>
                </div>
                <div className="mt-4 flex gap-2"><a href={'tel:' + o.phone} className="flex-1 rounded-full border border-black/15 bg-white px-3 py-2.5 text-center text-sm font-black text-black">📞 Call</a><a target="_blank" href={'https://wa.me/91' + String(o.phone).replace(/[^0-9]/g, '').slice(-10) + '?text=' + encodeURIComponent('Hello ' + o.customer_name + ', your Tulsi Home Kitchen order ' + o.order_id + ' is confirmed. Total ₹' + o.total)} className="flex-1 rounded-full bg-[#25D366] px-3 py-2.5 text-center text-sm font-black text-white">WhatsApp</a><button onClick={() => { navigator.clipboard.writeText(o.customer_name + ', ' + o.phone + ', ' + o.address + ' - ' + o.pincode); setMsg('Address copied.'); }} className="flex-1 rounded-full border border-black/15 bg-white px-3 py-2.5 text-sm font-black text-black">Copy Address</button></div>
                {['pending', 'preparing', 'out_for_delivery'].includes(o.status) && (
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button onClick={() => setStatus(o, 'preparing')} className="rounded-full border border-black/15 bg-white px-3 py-2.5 text-sm font-black text-black">Preparing</button>
                    <button onClick={() => setStatus(o, 'out_for_delivery')} className="rounded-full border border-black/15 bg-white px-3 py-2.5 text-sm font-black text-black">Out for Delivery</button>
                    <button onClick={() => fulfill(o)} className="rounded-full bg-black px-3 py-2.5 text-sm font-black text-white">Delivered</button>
                    <button onClick={() => setStatus(o, 'cancelled')} className="rounded-full border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-black text-red-700">Cancel Order</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === 'products' && (<>
      <div className="mt-6 space-y-5">
        {rows.map((row, i) => (
          <div key={row.id || row.slug} className="rounded-3xl border border-forest/15 bg-white p-4 shadow-sm">
            <div className="flex gap-4">
              {row.image_url ? <img src={row.image_url} alt="" className="h-24 w-24 rounded-2xl object-cover" /> : <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white text-xs font-bold text-black/50">No photo</div>}
              <div className="flex-1 space-y-2">
                <input value={row.name} onChange={(e) => set(i, 'name', e.target.value)} className="w-full rounded-xl border border-forest/20 px-3 py-2 font-bold" placeholder="Item name" />
                <input value={row.slug} onChange={(e) => set(i, 'slug', e.target.value)} className="w-full rounded-xl border border-forest/20 px-3 py-2 text-xs" placeholder="slug-like-this" />
                <label className="block text-xs font-bold text-green-800">Upload photo<input type="file" accept="image/*" className="mt-1 block w-full text-xs" onChange={(e) => e.target.files?.[0] && upload(i, row, e.target.files[0])} /></label>
              </div>
            </div>
            <textarea value={row.description || ''} onChange={(e) => set(i, 'description', e.target.value)} rows={2} className="mt-3 w-full rounded-xl border border-forest/20 px-3 py-2 text-sm" placeholder="Description" />
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['250g', '500g', '1kg'].map((w) => (<label key={w} className="text-xs font-bold text-black">{w} price ₹<input type="number" value={row.prices?.[w] ?? 0} onChange={(e) => setPrice(i, w, e.target.value)} className="mt-1 w-full rounded-xl border border-forest/20 px-3 py-2" /></label>))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={row.in_stock} onChange={(e) => set(i, 'in_stock', e.target.checked)} /> In stock</label>
              <label className="text-xs font-bold">Order <input type="number" value={row.sort_order} onChange={(e) => set(i, 'sort_order', e.target.value)} className="w-16 rounded-lg border border-forest/20 px-2 py-1.5" /></label>
              <span className="flex-1" />
              <button onClick={() => remove(row)} className="rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700">Delete</button>
              <button onClick={() => save(row)} className="rounded-full bg-[#14532d] px-6 py-2 text-sm font-black text-[#fff7e6]">Save</button>
            </div>
          </div>
        ))}
      </div>
      </>)}
      {tab === 'reviews' && <ReviewsAdmin />}
      {tab === 'notify' && <NotifyAdmin />}
      {tab === 'customers' && <CustomersAdmin />}
      {tab === 'products' && <button onClick={addNew} className="mt-6 w-full rounded-full border-2 border-dashed border-green-700 px-5 py-3 font-black text-green-800">+ Add New Item</button>}
    </div>
  );
}
