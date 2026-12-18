import { Mail, MessageCircle, Phone } from 'lucide-react';

export default function ContactCTA() {
  return (
    <section id="contact" className="bg-ivory px-4 pb-16 sm:px-6 sm:pb-20 md:pb-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-forest px-6 py-16 text-center shadow-lift sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-turmeric/15 blur-3xl" />
          <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-terracotta/20 blur-3xl" />
        </div>

        <div className="relative">
          <h2 className="font-serif text-3xl leading-[120%] font-semibold text-white sm:text-4xl md:text-5xl">
            <span style={{ color: "#fff" }}>Order on WhatsApp or Call</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-[150%] text-white/80 sm:text-base">
            Tell us what you would like and we will prepare it fresh and deliver it to your home.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/919427082805"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us
            </a>
            <a
              href="tel:+919427082805"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/80 px-8 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white hover:text-forest sm:w-auto"
            >
              <Phone className="h-4 w-4" />
              Call +91 94270 82805
            </a>
          </div>

          <a
            href="mailto:hetdavegames@gmail.com"
            className="mt-8 inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-turmeric sm:text-base"
          >
            <Mail className="h-4 w-4" />
            Email: hetdavegames@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
