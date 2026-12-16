import { useState } from 'react';
import { ArrowRight, MessageCircle, Plus, ShoppingBag } from 'lucide-react';
import { PRODUCTS, whatsappOrderLink, type Product } from '@/data/products';
import ProductModal from '@/components/ProductModal';
import { useCart } from '@/context/CartContext';

export default function Shop() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <section className="bg-cream py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-turmeric uppercase">Shop</p>
          <h1 className="mt-3 font-serif text-3xl leading-[120%] font-semibold text-forest sm:text-4xl md:text-5xl">
            Our Homemade Specials
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-[150%] text-forest/70 sm:text-base">
            Sold uncooked. Fry at home. Free home delivery in Nadiad city only.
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
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-ivory shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
      <div className={`relative h-44 bg-gradient-to-br ${product.cardClass}`}>
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(26, 77, 46, 0.12) 1px, transparent 0)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-serif text-6xl font-semibold text-forest/20 transition-transform duration-300 group-hover:scale-110">
            {product.name.charAt(0)}
          </span>
        </div>
        <span className="absolute top-4 left-4 rounded-full bg-forest px-3 py-1 text-[11px] font-medium tracking-wide text-white uppercase">
          {product.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-semibold text-forest">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-[150%] text-forest/70">{product.short}</p>
        <p className="mt-3 text-sm font-medium text-turmeric-dark">Price to be updated</p>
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
            <button
              type="button"
              aria-label={`Add ${product.name} to cart`}
              onClick={() => cart.add(product.slug)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
            >
              <Plus className="h-4 w-4" />
              <ShoppingBag className="h-4 w-4" />
            </button>
          </div>
          <a
            href={whatsappOrderLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-forest px-5 py-2 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
