import { MessageSquare, PhoneCall } from 'lucide-react';
import { site } from '../lib/content';

export function MobileCtaBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 px-4 py-3 shadow-[0_-10px_30px_rgba(15,23,42,0.08)] backdrop-blur-lg lg:hidden"
      role="region"
      aria-label="Quick booking actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={`tel:${site.phone.replace(/\s+/g, '')}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition active:scale-[0.98]"
        >
          <PhoneCall size={16} className="text-brand-600" />
          Call Now
        </a>
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-glow transition active:scale-[0.98]"
        >
          <MessageSquare size={16} />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
