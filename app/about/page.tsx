import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import { AnimatedReveal } from '../../components/animated-reveal';
import { PageHero } from '../../components/page-hero';
import { SectionHeading } from '../../components/section-heading';
import { benefits, site } from '../../lib/content';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Av Drive Travels India Limited in Indore, MP — chauffeur-driven cabs, airport pickups, outstation travel, and curated tours across India.',
  alternates: {
    canonical: '/about'
  }
};

export default function AboutPage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <PageHero
        eyebrow="About Us"
        title="Reliable cab and tour services based in Indore, serving across India."
        description="From airport drops and city rides to family pilgrimages and corporate movement, we deliver clean vehicles and courteous chauffeurs every kilometre."
      />

      <section className="section-shell section-spacing">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Who We Are"
            title={site.name}
            description="Operating from Indore (MP), we specialize in punctual chauffeur-driven rentals, outstation cabs, and curated travel across India."
          />
        </AnimatedReveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <AnimatedReveal>
            <div className="card p-6 leading-7 text-slate-600">
              <p>
                Whether you need an early-morning airport pickup, a weekend family escape, or coordinated wedding and corporate transport, our team keeps booking straightforward through direct phone and WhatsApp support.
              </p>
              <p className="mt-4">
                We focus on well-maintained AC vehicles, route-experienced drivers, and clear per-km or package quotes shared upfront so every journey stays stress-free.
              </p>
            </div>
          </AnimatedReveal>
          <AnimatedReveal>
            <div className="card p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">What we promise</p>
              <div className="mt-5 grid gap-3 text-sm text-slate-700">
                {benefits.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </section>
    </main>
  );
}