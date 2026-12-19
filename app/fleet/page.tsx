import type { Metadata } from 'next';
import { AnimatedReveal } from '../../components/animated-reveal';
import { FleetGrid } from '../../components/fleet-grid';
import { PageHero } from '../../components/page-hero';
import { SectionHeading } from '../../components/section-heading';
import { fleet, fleetRateNote } from '../../lib/content';

export const metadata: Metadata = {
  title: 'Fleet',
  description:
    'Compare AC hatchbacks, sedans, and 6–7 seater MPVs including Wagon R, Swift Dzire, Honda Amaze, Hyundai Aura, Ertiga, and Innova Crysta & Hycross.',
  alternates: {
    canonical: '/fleet'
  }
};

export default function FleetPage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <PageHero
        eyebrow="Our Fleet"
        title="Pick the ideal car for city rides, family trips, or highway tours."
        description="Every vehicle is regularly serviced, air-conditioned, and driven by an experienced chauffeur for smooth local and outstation journeys."
      />

      <section className="section-shell section-spacing">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Available Vehicles"
            title="Hatchbacks, sedans, and spacious MPVs"
            description={fleetRateNote}
          />
        </AnimatedReveal>
        <FleetGrid vehicles={fleet} />
      </section>
    </main>
  );
}