
import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
const ADMIN_EMAIL = 'hetdavegames@gmail.com';
type Row = any;
export default function Admin() {
  const [user, setUser] = useState<any>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState('');
  const load = async () => {
    const { data } = await supabase.from('products').select('*').order('sort_order');
    if (data) setRows(data);
  };
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    load();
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
  if (!user) return (<div className="mx-auto max-w-md px-4 py-16 text-center"><h1 className="font-serif text-3xl font-bold text-forest">Admin Panel</h1><p className="mt-2 text-sm text-forest/70">Login first with the owner Google account.</p><button onClick={() => supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + '/admin' } })} className="mt-6 w-full rounded-full bg-[#14532d] px-5 py-3 font-black text-[#fff7e6]">G&nbsp; Continue with Google</button></div>);
  if (user.email !== ADMIN_EMAIL) return (<div className="mx-auto max-w-md px-4 py-16 text-center"><h1 className="font-serif text-3xl font-bold text-forest">Access Denied</h1><p className="mt-2 text-sm text-forest/70">This panel is only for the owner. You are logged in as {user.email}.</p><button onClick={() => supabase.auth.signOut()} className="mt-6 rounded-full border border-forest/25 px-5 py-2.5 font-bold text-forest">Logout</button></div>);
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between"><h1 className="font-serif text-3xl font-bold text-forest">Admin Panel</h1><a href="/" className="text-sm font-bold text-green-800">← Website</a></div>
      <p className="mt-1 text-sm text-forest/70">Logged in as {user.email}. Change anything and press Save.</p>
      {msg && <p className="mt-4 rounded-2xl bg-green-100 px-4 py-3 text-sm font-bold text-green-900">{msg}</p>}
      <div className="mt-6 space-y-5">
        {rows.map((row, i) => (
          <div key={row.id || row.slug} className="rounded-3xl border border-forest/15 bg-white p-4 shadow-sm">
            <div className="flex gap-4">
              {row.image_url ? <img src={row.image_url} alt="" className="h-24 w-24 rounded-2xl object-cover" /> : <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[#fff7e6] text-xs font-bold text-forest/50">No photo</div>}
              <div className="flex-1 space-y-2">
                <input value={row.name} onChange={(e) => set(i, 'name', e.target.value)} className="w-full rounded-xl border border-forest/20 px-3 py-2 font-bold" placeholder="Item name" />
                <input value={row.slug} onChange={(e) => set(i, 'slug', e.target.value)} className="w-full rounded-xl border border-forest/20 px-3 py-2 text-xs" placeholder="slug-like-this" />
                <label className="block text-xs font-bold text-green-800">Upload photo<input type="file" accept="image/*" className="mt-1 block w-full text-xs" onChange={(e) => e.target.files?.[0] && upload(i, row, e.target.files[0])} /></label>
              </div>
            </div>
            <textarea value={row.description || ''} onChange={(e) => set(i, 'description', e.target.value)} rows={2} className="mt-3 w-full rounded-xl border border-forest/20 px-3 py-2 text-sm" placeholder="Description" />
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['250g', '500g', '1kg'].map((w) => (<label key={w} className="text-xs font-bold text-forest">{w} price ₹<input type="number" value={row.prices?.[w] ?? 0} onChange={(e) => setPrice(i, w, e.target.value)} className="mt-1 w-full rounded-xl border border-forest/20 px-3 py-2" /></label>))}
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
      <button onClick={addNew} className="mt-6 w-full rounded-full border-2 border-dashed border-green-700 px-5 py-3 font-black text-green-800">+ Add New Item</button>
    </div>
  );
}
