import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Compass,
  HeartHandshake,
  Plane,
  Route,
  ShieldCheck,
  Sparkles,
  type LucideIcon
} from 'lucide-react';
import { AnimatedReveal } from '../components/animated-reveal';
import { FleetCard } from '../components/fleet-card';
import { LeadForm } from '../components/lead-form';
import { PackageCard } from '../components/package-card';
import { SectionHeading } from '../components/section-heading';
import {
  benefits,
  faqs,
  fleet,
  fleetRateNote,
  packages,
  services,
  site,
  stats,
  testimonials,
  type ServiceIconKey
} from '../lib/content';

const serviceIcons: Record<ServiceIconKey, LucideIcon> = {
  plane: Plane,
  clock: Clock3,
  route: Route,
  compass: Compass,
  briefcase: Briefcase,
  heart: HeartHandshake
};

export const metadata: Metadata = {
  alternates: {
    canonical: '/'
  }
};

export default function HomePage() {
  return (
    <main>
      <section className="bg-slate-950 bg-[radial-gradient(circle_at_top,rgba(58,163,255,0.18),transparent_32%),radial-gradient(circle_at_85%_0%,rgba(255,159,42,0.16),transparent_28%)]">
        <div className="section-shell py-10 sm:py-14 lg:py-20">
          <div className="grid gap-10 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1425]/80 bg-hero-radial p-6 text-white shadow-2xl shadow-brand-950/30 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
            <AnimatedReveal immediate>
              <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90">
                <Sparkles size={16} />
                {site.tagline}
              </p>
              <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Comfort-first tour, taxi, and cab bookings built for smooth journeys.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
                {site.description} Count on punctual pickups from Indore, transparent per-km quotes, and clean AC vehicles for every route.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:translate-y-[-1px]">
                  Book a Trip
                  <ArrowRight size={16} />
                </Link>
                <Link href="/fleet" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5">
                  View Fleet
                </Link>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                    <p className="font-display text-2xl font-semibold">{stat.value}</p>
                    <p className="mt-1 text-sm text-slate-200">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            </AnimatedReveal>

            <AnimatedReveal immediate>
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/40 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-300">Fast enquiry</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white">Request a callback or WhatsApp quote</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">Share your route, travel date, and vehicle preference for a quick trip-ready quote.</p>
                <div className="mt-6">
                  <LeadForm />
                </div>
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 text-slate-900">
        <div className="section-shell section-spacing">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Services"
            title="Travel services tailored for every journey"
            description="From punctual airport pickups in Indore to multi-day family tours and corporate travel across India, pick the ride that fits your schedule."
          />
        </AnimatedReveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <AnimatedReveal key={service.title}>
                <article className="card flex h-full flex-col justify-between gap-4 p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                        <Icon size={20} />
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {service.badge}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-slate-950">{service.title}</h3>
                    <p className="mt-2.5 text-sm leading-7 text-slate-600">{service.description}</p>
                  </div>
                </article>
              </AnimatedReveal>
            );
          })}
        </div>
        </div>
      </section>

      <section className="bg-white text-slate-900">
        <div className="section-shell section-spacing">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Our Fleet"
            title="Clean, chauffeur-driven cars ready for your trip"
            description="Compare seating, luggage capacity, and starting per-km rates across hatchbacks, sedans, and spacious MPVs."
          />
        </AnimatedReveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {fleet.slice(0, 6).map((vehicle) => (
            <AnimatedReveal key={vehicle.name}>
              <FleetCard vehicle={vehicle} />
            </AnimatedReveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">{fleetRateNote}</p>
        <div className="mt-10 flex justify-center">
          <Link href="/fleet" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-brand-500 hover:text-brand-700">
            See full fleet
            <ArrowRight size={16} />
          </Link>
        </div>
        </div>
      </section>

      <section className="bg-slate-50 text-slate-900">
        <div className="section-shell section-spacing">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Tour Packages"
            title="Popular routes and custom travel itineraries"
            description="Choose a curated route or share your preferred destinations and dates for a tailored cab and tour quote."
          />
        </AnimatedReveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {packages.map((item) => (
            <AnimatedReveal key={item.title}>
              <PackageCard item={item} />
            </AnimatedReveal>
          ))}
        </div>
        </div>
      </section>

      <section className="bg-white text-slate-900">
        <div className="section-shell section-spacing">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Why Av Drive Travels"
            title="Built around punctuality, safety, and clear fares"
            description="Clean vehicles, experienced route drivers, and straightforward quotes shared before your journey begins."
          />
        </AnimatedReveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <AnimatedReveal>
            <div className="card p-6">
              <div className="flex items-center gap-3 text-brand-700">
                <ShieldCheck size={18} />
                <span className="text-sm font-semibold uppercase tracking-[0.2em]">Service promise</span>
              </div>
              <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-600">
                {benefits.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedReveal>
          <AnimatedReveal>
            <div className="card p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Traveler feedback</p>
              <div className="mt-5 grid gap-4">
                {testimonials.map((item) => (
                  <blockquote key={item.name} className="rounded-3xl bg-slate-50 p-5">
                    <p className="text-sm leading-7 text-slate-700">“{item.quote}”</p>
                    <footer className="mt-3">
                      <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.trip}</p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </AnimatedReveal>
        </div>
        </div>
      </section>

      <section className="bg-slate-50 text-slate-900">
        <div className="section-shell section-spacing">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Quick answers on bookings, outstation billing, airport transfers, and vehicle choices."
          />
        </AnimatedReveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {faqs.map((item) => (
            <AnimatedReveal key={item.question}>
              <details className="card group p-6 transition open:border-brand-200 open:shadow-glow">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-slate-950 [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-brand-600"
                  />
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
              </details>
            </AnimatedReveal>
          ))}
        </div>
        </div>
      </section>

    </main>
  );
}