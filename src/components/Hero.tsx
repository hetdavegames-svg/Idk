import { Leaf, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-turmeric/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-20 md:py-28">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-cream px-4 py-1.5 text-xs font-medium tracking-wide text-forest shadow-soft sm:text-sm">
          <Sparkles className="h-4 w-4 text-turmeric" />
          <span className="hidden sm:inline">Made at home in Nadiad, Gujarat</span>
          <span className="sm:hidden">Made in Nadiad, Gujarat</span>
        </span>

        <h1 className="font-gujarati-serif text-4xl leading-[120%] font-semibold text-forest sm:text-5xl md:text-6xl">
          ઘરનો સ્વાદ, હવે તમારા ઘરે.
        </h1>

        <p className="font-gujarati-sans mt-5 max-w-2xl text-base leading-[150%] text-forest/75 sm:text-lg md:text-xl">
          પરંપરાગત ગુજરાતી સ્વાદની ઘરેલું તૈયારીઓ, તમારા પરિવાર માટે.
        </p>

        <p className="mt-3 max-w-2xl text-sm leading-[150%] text-forest/60 sm:text-base">
          Authentic homemade Gujarati snacks, made in Nadiad, delivered to your home.
        </p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="#products"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-8 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-dark hover:shadow-lift sm:w-auto"
          >
            <Leaf className="h-4 w-4" />
            Explore Products
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-full border-2 border-forest px-8 py-3 text-sm font-semibold text-forest transition-all hover:-translate-y-0.5 hover:bg-forest hover:text-white sm:w-auto"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
