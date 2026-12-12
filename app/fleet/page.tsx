import { AnimatedReveal } from '../../components/animated-reveal';
import { FleetCard } from '../../components/fleet-card';
import { PageHero } from '../../components/page-hero';
import { SectionHeading } from '../../components/section-heading';
import { fleet, fleetRateNote } from '../../lib/content';

export const metadata = {
  title: 'Fleet'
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
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {fleet.map((vehicle) => (
            <AnimatedReveal key={vehicle.name}>
              <FleetCard vehicle={vehicle} />
            </AnimatedReveal>
          ))}
        </div>
      </section>
    </main>
  );
}