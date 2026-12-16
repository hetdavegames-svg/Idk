import { ArrowRight } from 'lucide-react';

type Product = {
  name: string;
  description: string;
  cardClass: string;
};

const PRODUCTS: Product[] = [
  {
    name: 'Ready-to-Fry Potato Chips',
    description: 'Fresh potato chips cut and packed at home — fry them in your own kitchen and serve hot.',
    cardClass: 'from-turmeric/25 via-ivory to-turmeric/10',
  },
  {
    name: 'Potato Katri',
    description: 'Traditional potato katri prepared the Gujarati way — crisp outside, soft inside when fried.',
    cardClass: 'from-terracotta/25 via-ivory to-terracotta/10',
  },
  {
    name: 'Sabudana Chakri',
    description: 'Crunchy sabudana chakri, hand-rolled and sun-dried at home for that authentic taste.',
    cardClass: 'from-forest/15 via-ivory to-forest/5',
  },
];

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
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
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
          Ready to fry
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-semibold text-forest">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-[150%] text-forest/70">{product.description}</p>
        <p className="mt-3 text-sm font-medium text-turmeric-dark">Price to be updated</p>
        <a
          href="#contact"
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-terracotta-dark"
        >
          View Product
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </article>
  );
}
