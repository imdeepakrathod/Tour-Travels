import { CheckCircle2 } from 'lucide-react';
import { AnimatedReveal } from '../../components/animated-reveal';
import { PageHero } from '../../components/page-hero';
import { SectionHeading } from '../../components/section-heading';
import { packages } from '../../lib/content';

export const metadata = {
  title: 'Packages'
};

export default function PackagesPage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <PageHero
        eyebrow="Tour Packages"
        title="Curated road trips, pilgrimage circuits, and business travel plans."
        description="Travel at your own pace with dedicated AC cabs and custom multi-day itineraries starting from Indore and major hubs across India."
      />

      <section className="section-shell section-spacing">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Featured Tours"
            title="Flexible itineraries tailored to your group"
            description="Every package includes custom route planning and vehicle choices matched to your group size and travel dates."
          />
        </AnimatedReveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {packages.map((item) => (
            <AnimatedReveal key={item.title}>
              <article className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-slate-950">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.duration} · {item.recommendedVehicle}
                    </p>
                  </div>
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{item.price}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.details}</p>
                <ul className="mt-4 grid gap-2 text-sm text-slate-700">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="shrink-0 text-brand-600" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </AnimatedReveal>
          ))}
        </div>
      </section>
    </main>
  );
}