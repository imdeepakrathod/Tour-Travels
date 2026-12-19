import type { Metadata } from 'next';
import { Clock3, MapPin, MessageSquare, PhoneCall } from 'lucide-react';
import { AnimatedReveal } from '../../components/animated-reveal';
import { LeadForm } from '../../components/lead-form';
import { PageHero } from '../../components/page-hero';
import { SectionHeading } from '../../components/section-heading';
import { site } from '../../lib/content';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Book a cab or request an instant WhatsApp quote 24/7 from Av Drive Travels India Limited in Indore, MP.',
  alternates: {
    canonical: '/contact'
  }
};

export default function ContactPage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <PageHero
        eyebrow="Contact & Booking"
        title="Plan your ride or request an instant WhatsApp quote."
        description="Call directly or share your pickup city, travel date, and preferred vehicle — our Indore dispatch desk is available 24/7."
      />

      <section className="section-shell section-spacing">
        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <AnimatedReveal>
            <div className="card p-6 sm:p-8">
              <SectionHeading
                eyebrow="Quick Contact"
                title="Reach our 24/7 booking desk"
                description="Call directly, start a WhatsApp chat, or submit your trip details below."
              />
              <div className="mt-6 grid gap-4 text-sm text-slate-600">
                <a href={`tel:${site.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 font-semibold text-slate-900 transition hover:bg-slate-100">
                  <PhoneCall size={18} className="shrink-0 text-brand-600" />
                  {site.phone}
                </a>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 font-semibold text-slate-900 transition hover:bg-slate-100">
                  <MessageSquare size={18} className="shrink-0 text-brand-600" />
                  WhatsApp enquiry
                </a>
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 font-semibold text-slate-900">
                  <MapPin size={18} className="shrink-0 text-brand-600" />
                  {site.address} · Pan India Service
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 font-semibold text-slate-900">
                  <Clock3 size={18} className="shrink-0 text-brand-600" />
                  {site.hours}
                </div>
              </div>
            </div>
          </AnimatedReveal>
          <AnimatedReveal>
            <LeadForm />
          </AnimatedReveal>
        </div>
      </section>
    </main>
  );
}