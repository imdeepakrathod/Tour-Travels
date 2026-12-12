import Link from 'next/link';
import { ArrowRight, Car, CheckCircle2, Clock3 } from 'lucide-react';
import type { packages } from '../lib/content';

type TourPackage = (typeof packages)[number];

type PackageCardProps = {
  item: TourPackage;
};

export function PackageCard({ item }: PackageCardProps) {
  return (
    <article className="card flex h-full flex-col justify-between gap-6 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-semibold text-slate-950">{item.title}</h3>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 size={14} className="text-brand-600" />
                {item.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Car size={14} className="text-brand-600" />
                {item.recommendedVehicle}
              </span>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            {item.price}
          </span>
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
      </div>

      <div className="border-t border-slate-100 pt-4">
        <Link
          href={`/contact?package=${encodeURIComponent(item.title)}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700 sm:w-auto"
        >
          Get Custom Quote
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
