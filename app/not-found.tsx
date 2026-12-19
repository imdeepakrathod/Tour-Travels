import Link from 'next/link';
import { ArrowRight, Car, Home, PhoneCall } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <section className="section-shell section-spacing">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-slate-950 bg-hero-radial px-6 py-14 text-center text-white shadow-2xl shadow-brand-950/30 sm:px-12 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Error 404</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            This route is off our map.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-200">
            The page you are looking for may have moved or does not exist. Head back home, browse our fleet, or reach our 24/7 Indore booking desk.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:-translate-y-0.5"
            >
              <Home size={16} />
              Back to Home
            </Link>
            <Link
              href="/fleet"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Car size={16} />
              Browse Fleet
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <PhoneCall size={16} />
              Contact Us
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
