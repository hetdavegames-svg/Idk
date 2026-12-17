import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { PRODUCTS } from '@/data/products';
import { priceFor, isInStock } from '@/data/liveProducts';
const ITEMS = PRODUCTS.map((p) => ({ slug: p.slug, name: p.name, img: p.image, prices: { '250g': priceFor(p.slug, '250g'), '500g': priceFor(p.slug, '500g'), '1kg': priceFor(p.slug, '1kg') }, stock: isInStock(p.slug) }));
type W = '250g' | '500g' | '1kg';
export default function InteractiveHome() {
  const cart = useCart();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [slide, setSlide] = useState(50);
  const [sel, setSel] = useState<Record<string, { w: W; qty: number }>>(() => Object.fromEntries(ITEMS.map((i) => [i.slug, { w: '500g' as W, qty: 0 }])));
  const [added, setAdded] = useState(false);
  const total = ITEMS.reduce((sum, i) => sum + i.prices[(sel[i.slug] ?? { w: '500g' as W, qty: 0 }).w] * (sel[i.slug] ?? { w: '500g' as W, qty: 0 }).qty, 0);
  function move(e: React.MouseEvent | React.TouchEvent) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const cx = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const cy = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setTilt({ x: ((cx - r.left) / r.width - 0.5) * 2, y: ((cy - r.top) / r.height - 0.5) * 2 });
  }
  function addCombo() {
    ITEMS.forEach((i) => { for (let n = 0; n < (sel[i.slug] ?? { w: '500g' as W, qty: 0 }).qty; n++) cart.add(i.slug, (sel[i.slug] ?? { w: '500g' as W, qty: 0 }).w); });
    setAdded(true); window.setTimeout(() => setAdded(false), 2500);
  }
  return (
    <div className="overflow-hidden">
      <style>{`@keyframes floaty{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-16px) rotate(3deg)}}`}</style>
      <section onMouseMove={move} onTouchMove={move} className="relative px-4 py-14 text-center">
        <h2 className="text-4xl font-black text-forest sm:text-6xl">Fresh. Crispy. Homemade.</h2>
        <p className="mt-3 text-sm text-forest/70">Move your finger or mouse and watch them fly</p>
        <div className="relative mx-auto mt-8 h-64 max-w-2xl sm:h-80">
          {ITEMS.map((i, idx) => (
            <img key={i.slug} src={i.img} alt={i.name} className="absolute w-36 rounded-[2rem] object-cover shadow-2xl sm:w-52"
              style={{ left: `${idx * 32}%`, top: idx === 1 ? '18%' : '0', aspectRatio: '1', animation: `floaty ${3 + idx}s ease-in-out infinite`, translate: `${tilt.x * (10 + idx * 12)}px ${tilt.y * (8 + idx * 8)}px` }} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-10">
        <h3 className="text-center text-3xl font-black text-forest">Make Your Own Combo</h3>
        <div className="mt-6 space-y-3">
          {ITEMS.map((i) => (
            <div key={i.slug} className="flex flex-wrap items-center gap-3 rounded-3xl bg-white p-3 shadow">
              <img src={i.img} alt={i.name} className="h-16 w-16 rounded-2xl object-cover" />
              <div className="min-w-28 flex-1"><p className="font-bold text-forest">{i.name}</p><p className="text-sm font-black text-terracotta">₹{i.prices[(sel[i.slug] ?? { w: '500g' as W, qty: 0 }).w]} for {(sel[i.slug] ?? { w: '500g' as W, qty: 0 }).w}</p></div>
              {i.stock ? (<>
                <select value={(sel[i.slug] ?? { w: '500g' as W, qty: 0 }).w} onChange={(e) => setSel({ ...sel, [i.slug]: { ...sel[i.slug], w: e.target.value as W } })} className="rounded-full border border-forest/20 px-3 py-2 text-sm font-semibold">
                  <option>250g</option><option>500g</option><option>1kg</option>
                </select>
                <div className="flex items-center gap-2">
                  <button onClick={() => setSel({ ...sel, [i.slug]: { ...sel[i.slug], qty: Math.max(0, (sel[i.slug] ?? { w: '500g' as W, qty: 0 }).qty - 1) } })} className="h-9 w-9 rounded-full bg-forest font-black text-white">-</button>
                  <span className="w-6 text-center font-black">{(sel[i.slug] ?? { w: '500g' as W, qty: 0 }).qty}</span>
                  <button onClick={() => setSel({ ...sel, [i.slug]: { ...sel[i.slug], qty: (sel[i.slug] ?? { w: '500g' as W, qty: 0 }).qty + 1 } })} className="h-9 w-9 rounded-full bg-terracotta font-black text-white">+</button>
                </div></>) : <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800">Out of Stock</span>}
            </div>
          ))}
        </div>
        <button disabled={total === 0} onClick={addCombo} className="mt-5 w-full rounded-full bg-forest py-4 font-black text-white disabled:opacity-40">{added ? 'Item successfully added to cart' : `Add Combo to Cart - ₹${total}`}</button>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-10">
        <h3 className="text-center text-3xl font-black text-forest">Raw to Crispy</h3>
        <p className="mt-2 text-center text-sm text-forest/70">Drag the slider</p>
        <div className="relative mt-6 overflow-hidden rounded-[2rem] shadow-2xl" style={{ aspectRatio: '16/10' }}>
          <img src="/images/chips.jpeg" alt="Crispy chips" className="absolute inset-0 h-full w-full object-cover" />
          <img src="/images/rawpotato.jpeg" alt="Raw potato" className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - slide}% 0 0)` }} />
          <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white">Before</span>
          <span className="absolute right-4 top-4 rounded-full bg-terracotta px-3 py-1 text-xs font-bold text-white">After</span>
          <div className="absolute inset-y-0 w-1 bg-white shadow" style={{ left: `${slide}%` }} />
          <input type="range" min="0" max="100" value={slide} onChange={(e) => setSlide(Number(e.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
        </div>
      </section>
    </div>
  );
}
