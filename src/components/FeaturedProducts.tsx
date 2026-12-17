import { useState } from 'react';
import NotifyMe from '@/components/NotifyMe';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, WEIGHTS, type Weight } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function FeaturedProducts() {
  return (
    <section id="products" className="bg-cream py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-turmeric uppercase">Fry at home, fresh every time</p>
          <h2 className="mt-3 font-serif text-3xl leading-[120%] font-semibold text-forest sm:text-4xl md:text-5xl">
            Our Homemade Specials
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-[150%] text-forest/70 sm:text-base">
            Every snack is sent to you uncooked, so it reaches your plate hot and fresh from your own kadhai.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-8 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-dark hover:shadow-lift"
          >
            View All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: (typeof PRODUCTS)[number] }) {
  const [weight, setWeight] = useState<Weight>('250g');
  const cart = useCart();
  const [added, setAdded] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-ivory shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
      <div className="relative h-44 overflow-hidden">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-forest px-3 py-1 text-[11px] font-medium tracking-wide text-white uppercase">
          {product.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-semibold text-forest">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-[150%] text-forest/70">{product.short}</p>

        <div className="mt-4">
          <p className="text-xs font-semibold text-forest">Select weight</p>
          <div className="mt-2 flex gap-2">
            {WEIGHTS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWeight(w)}
                className={`flex-1 rounded-full border px-2 py-1.5 text-xs font-semibold transition-colors ${
                  weight === w
                    ? 'border-forest bg-forest text-white'
                    : 'border-forest/20 text-forest hover:border-forest/50'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 text-xl font-extrabold tracking-tight text-forest">₹{product.slug === 'sabudana-chakri' ? (weight === '1kg' ? 280 : weight === '500g' ? 140 : 70) : (weight === '1kg' ? 400 : weight === '500g' ? 200 : 100)} for {weight}</p>
        {product.slug === 'sabudana-chakri' ? <NotifyMe productName={product.name} /> : (<button type="button" onClick={() => { cart.add(product.slug, weight); setAdded(true); window.setTimeout(() => setAdded(false), 2500); }} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-dark">{added ? "Added ✓" : "Add to Cart"}</button>)}
        {added && <p className="mt-2 rounded-full bg-green-100 px-3 py-1.5 text-center text-xs font-bold text-green-800">Item successfully added to cart</p>}
        <Link
          to={`/shop?product=${product.slug}`}
          state={{ weight }}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
        >
          View Product
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
