import { Banknote, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-forest-dark pb-20 text-white md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div>
            <p className="font-serif text-xl font-semibold tracking-wide">TULSI'S HOME KITCHEN</p>
            <p className="mt-2 flex items-center justify-center gap-2 text-sm text-white/70 md:justify-start">
              <MapPin className="h-4 w-4 text-turmeric" />
              Nadiad, Gujarat
            </p>
          </div>

          <div className="space-y-2 text-sm text-white/80">
            <a
              href="tel:+919427082805"
              className="flex items-center justify-center gap-2 transition-colors hover:text-turmeric md:justify-start"
            >
              <Phone className="h-4 w-4 text-turmeric" />
              +91 94270 82805
            </a>
            <a
              href="mailto:hetdavegames@gmail.com"
              className="flex items-center justify-center gap-2 transition-colors hover:text-turmeric md:justify-start"
            >
              <Mail className="h-4 w-4 text-turmeric" />
              hetdavegames@gmail.com
            </a>
          </div>

          <p className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white/80">
            <Banknote className="h-4 w-4 text-turmeric" />
            Payment: Cash on Delivery Only
          </p>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-white/60 sm:text-sm">
          © 2026 Tulsis Home Kitchen
        </div>
      </div>
    </footer>
  );
}
