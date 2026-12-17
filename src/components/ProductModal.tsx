import { useEffect, useState } from 'react';
import NotifyMe from '@/components/NotifyMe';
import { ArrowRight, Plus, ShoppingBag, X } from 'lucide-react';
import { WEIGHTS, whatsappOrderLink, type Product, type Weight } from '@/data/products';
import { useCart } from '@/context/CartContext';

type Props = {
  product: Product;
  onClose: () => void;
};

export default function ProductModal({ product, onClose }: Props) {
  const cart = useCart();
  const [weight, setWeight] = useState<Weight>('250g');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-forest/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-cream shadow-lift sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-44 overflow-hidden">
          <img src={product.image} alt={product.imageAlt} className="h-full w-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-forest shadow-soft transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <span className="inline-block rounded-full bg-forest px-3 py-1 text-[11px] font-medium tracking-wide text-white uppercase">
            {product.badge}
          </span>
          <h3 className="mt-3 font-serif text-2xl font-semibold text-forest">{product.name}</h3>
          <p className="mt-3 text-sm leading-[150%] text-forest/70 sm:text-base">{product.detail}</p>

          <div className="mt-5 rounded-2xl border border-turmeric/40 bg-turmeric/10 px-4 py-3">
            <p className="text-sm font-semibold text-forest">{product.fryNote}</p>
            <p className="mt-1 text-xs text-forest/70 sm:text-sm">
              Sold uncooked — fry fresh in your own kitchen before eating.
            </p>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold text-forest">Select weight</p>
            <div className="mt-2 flex gap-2">
              {WEIGHTS.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWeight(w)}
                  className={`flex-1 rounded-full border px-3 py-2 text-sm font-semibold transition-colors ${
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

          <p className="mt-5 text-sm font-medium text-turmeric-dark">₹{product.slug === 'sabudana-chakri' ? (weight === '1kg' ? 280 : weight === '500g' ? 140 : 70) : (weight === '1kg' ? 400 : weight === '500g' ? 200 : 100)} for {weight}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {product.slug === 'sabudana-chakri' ? <NotifyMe productName={product.name} /> : (<button
              type="button"
              onClick={() => {
                cart.add(product.slug, weight);
                cart.setOpen(true);
                onClose();
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
            >
              <Plus className="h-4 w-4" />
              Add {weight} to Cart
            </button>)}
            {product.slug !== 'sabudana-chakri' && (<a
              href={whatsappOrderLink(product.name, weight)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
            >
              Order on WhatsApp
            </a>)}
          </div>
          <a
            href="tel:+919427082805"
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-forest px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
          >
            Call to Order
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
