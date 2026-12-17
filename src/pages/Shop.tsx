import { useEffect, useState } from 'react';
import NotifyMe from '@/components/NotifyMe';
import { useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight, MessageCircle, Plus, ShoppingBag } from 'lucide-react';
import {
  PRODUCTS,
  WEIGHTS,
  whatsappOrderLink,
  type Product,
  type Weight,
} from '@/data/products';
import ProductModal from '@/components/ProductModal';
import { useCart } from '@/context/CartContext';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const slug = searchParams.get('product');
  const preselected = PRODUCTS.find((p) => p.slug === slug) ?? null;
  const [selected, setSelected] = useState<Product | null>(preselected);

  // keep modal in sync if the query param changes while already on /shop
  useEffect(() => {
    setSelected(preselected);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, location.key]);

  return (
    <section className="bg-cream py-14 pb-28 sm:py-16 md:py-20 md:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-turmeric uppercase">Shop</p>
          <h1 className="mt-3 font-serif text-3xl leading-[120%] font-semibold text-forest sm:text-4xl md:text-5xl">
            Our Homemade Specials
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-[150%] text-forest/70 sm:text-base">
            Sold uncooked. Fry at home. Free delivery in hot areas of Nadiad - Vaniawad, Santram and Kishan Samosa Lane.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.slug} product={product} onView={() => setSelected(product)} />
          ))}
        </div>
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function ProductCard({ product, onView }: { product: Product; onView: () => void }) {
  const cart = useCart();
  const [weight, setWeight] = useState<Weight>('250g');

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

        <div className="mt-5 flex flex-col gap-2.5">
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={onView}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
            >
              View Details
              <ArrowRight className="h-4 w-4" />
            </button>
            {product.slug === 'sabudana-chakri' ? <NotifyMe productName={product.name} /> : (<button
              type="button"
              aria-label={`Add ${product.name} (${weight}) to cart`}
              onClick={() => cart.add(product.slug, weight)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
            >
              <Plus className="h-4 w-4" />
              <ShoppingBag className="h-4 w-4" />
            </button>)}
          </div>
          {product.slug !== 'sabudana-chakri' && (<a
            href={whatsappOrderLink(product.name, weight)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-forest px-5 py-2 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Order on WhatsApp
          </a>)}
        </div>
      </div>
    </article>
  );
}
