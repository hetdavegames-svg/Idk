import { Bike, Phone } from 'lucide-react';

export default function DeliveryInfo() {
  return (
    <section className="bg-cream py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-turmeric/30 bg-gradient-to-br from-turmeric/15 via-cream to-ivory p-8 shadow-soft sm:p-12">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest text-turmeric">
              <Bike className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-serif text-3xl leading-[120%] font-semibold text-forest sm:text-4xl">Delivery</h2>
            <p className="font-gujarati-sans mt-4 text-lg leading-[150%] font-medium text-forest">
              નડિયાદ શહેરમાં જ મફત હોમ ડિલિવરી.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-[150%] text-forest/70 sm:text-base">
              Free delivery in hot areas of Nadiad - Vaniawad, Santram and Kishan Samosa Lane. Outside Nadiad — paid delivery, call{' '}
              <a href="tel:+919427082805" className="font-semibold text-terracotta underline underline-offset-2 hover:text-terracotta-dark">
                +91 94270 82805
              </a>{' '}
              for details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
