import Link from 'next/link';
import { Clock3, MapPin, MessageSquare, PhoneCall } from 'lucide-react';
import { navLinks, site } from '../lib/content';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white pb-20 text-slate-700 lg:pb-0">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold text-slate-950">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">{site.description}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-700">
            <MapPin size={14} className="shrink-0 text-brand-600" />
            <span>{site.address} · Pan India Service</span>
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Quick links</p>
          <div className="mt-4 grid gap-3 text-sm">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-brand-600">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Contact &amp; Support</p>
          <div className="mt-4 grid gap-3 text-sm">
            <a
              href={`tel:${site.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2.5 font-medium text-slate-900 transition hover:text-brand-600"
            >
              <PhoneCall size={15} className="shrink-0 text-brand-600" />
              {site.phone}
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 font-medium text-slate-900 transition hover:text-brand-600"
            >
              <MessageSquare size={15} className="shrink-0 text-brand-600" />
              Chat on WhatsApp
            </a>
            <span className="inline-flex items-center gap-2.5 text-slate-600">
              <Clock3 size={15} className="shrink-0 text-brand-600" />
              {site.hours}
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
        <div className="section-shell flex flex-col items-center justify-between gap-2 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Toll, parking, state taxes, and night driver allowance are billed as applicable.</p>
        </div>
      </div>
    </footer>
  );
}