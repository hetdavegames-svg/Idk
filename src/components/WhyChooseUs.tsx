import { ChefHat, Flame, MapPin } from 'lucide-react';

const REASONS = [
  {
    icon: ChefHat,
    title: '100% Homemade',
    text: 'Every batch is prepared in our own home kitchen, in small quantities, with full care.',
  },
  {
    icon: Flame,
    title: 'Traditional Gujarati Taste',
    text: 'Recipes passed down through the family — the same taste you grew up eating.',
  },
  {
    icon: MapPin,
    title: 'Made Fresh in Nadiad',
    text: 'Prepared fresh in Nadiad and delivered straight to your doorstep in the city.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-ivory py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-turmeric uppercase">Why families trust us</p>
          <h2 className="mt-3 font-serif text-3xl leading-[120%] font-semibold text-forest sm:text-4xl md:text-5xl">
            Why Choose Us
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="rounded-3xl border border-forest/10 bg-cream p-8 text-center shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest text-turmeric">
                <reason.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-forest">{reason.title}</h3>
              <p className="mt-2 text-sm leading-[150%] text-forest/70">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
