import type { Metadata } from 'next';
import { AnimatedReveal } from '../../components/animated-reveal';
import { PackageCard } from '../../components/package-card';
import { PageHero } from '../../components/page-hero';
import { SectionHeading } from '../../components/section-heading';
import { packages } from '../../lib/content';

export const metadata: Metadata = {
  title: 'Packages',
  description:
    'Explore custom tour packages from Indore including weekend hill & heritage escapes, Ujjain–Omkareshwar pilgrimage circuits, Golden Triangle tours, and corporate travel.',
  alternates: {
    canonical: '/packages'
  }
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
              <PackageCard item={item} />
            </AnimatedReveal>
          ))}
        </div>
      </section>
    </main>
  );
}