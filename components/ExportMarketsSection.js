import Link from 'next/link';
import { Anchor, ArrowRight, Globe2, ShieldCheck, Truck } from 'lucide-react';
import { EXPORT_HUBS } from '@/lib/seo';

export default function ExportMarketsSection() {
  return (
    <section
      id="export-markets"
      aria-labelledby="export-markets-heading"
      className="py-20 md:py-24 bg-[#102035] text-paper border-t border-paper/10 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-paper/15">
          <div className="max-w-3xl">
            <p className="mono-label text-xs uppercase text-amber tracking-widest font-bold mb-3 flex items-center gap-2">
              <Globe2 className="w-4 h-4 shrink-0" />
              <span>Africa &amp; Global Export Corridors</span>
            </p>
            <h2
              id="export-markets-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white leading-[1.05]"
            >
              LHD &amp; RHD Fleets Shipped Direct From India
            </h2>
            <p className="mt-4 text-paper/75 text-base sm:text-lg leading-relaxed">
              Factory-new Tata, Ashok Leyland, Eicher, JCB, Mahindra, Swaraj &amp; Sonalika units
              dispatched FOB Mundra / Nhava Sheva or CIF to West, Central, East, and Southern Africa
              ports.
            </p>
          </div>

          <Link
            href="/export"
            className="mono-label text-xs uppercase font-bold bg-amber hover:bg-[#D49912] text-[#102035] px-6 py-3.5 rounded-sm transition-colors inline-flex items-center justify-center gap-2 shrink-0"
          >
            <span>Explore All Export Corridors</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Corridor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXPORT_HUBS.map((hub) => {
            const highlightedCountries = [...hub.tier1Countries, ...hub.tier2Countries].slice(0, 6);
            return (
              <Link
                key={hub.slug}
                href={`/export/${hub.slug}`}
                className="group bg-white/[0.04] hover:bg-white/[0.08] border border-paper/15 hover:border-amber/60 rounded-xl p-6 flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="mono-label text-[11px] uppercase tracking-wider text-amber font-bold">
                      {hub.regionLabel}
                    </span>
                    <span className="mono-label text-[10px] uppercase px-2.5 py-1 rounded bg-paper/10 text-paper font-semibold border border-paper/15">
                      {hub.steeringCode}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold uppercase text-white group-hover:text-amber transition-colors leading-tight mb-2.5">
                    {hub.shortName}
                  </h3>

                  <p className="text-sm text-paper/75 leading-relaxed mb-4">
                    {hub.summary}
                  </p>

                  <p className="text-xs text-paper/60 leading-relaxed border-t border-paper/10 pt-3">
                    <span className="font-semibold text-paper/85">Key Markets: </span>
                    {highlightedCountries.join(', ')}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-paper/10 flex items-center justify-between text-xs mono-label uppercase text-amber font-bold">
                  <span>View Corridor Guide</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}

          {/* Logistics & Language Assurance Card to keep a crisp 3x2 grid on desktop */}
          <div className="bg-[#162B47] border border-amber/35 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <span className="mono-label text-[11px] uppercase tracking-wider text-amber font-bold block mb-3">
                Port &amp; Trade Desk
              </span>
              <h3 className="font-display text-2xl font-bold uppercase text-white leading-tight mb-4">
                Built for Importers, Dealers &amp; Tenders
              </h3>
              <ul className="space-y-3 text-sm text-paper/80">
                <li className="flex items-start gap-2.5">
                  <Anchor className="w-4 h-4 text-amber shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">FOB Mundra &amp; Nhava Sheva</strong> or CIF sea
                    freight via Ro-Ro, Flat Rack &amp; Container.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Truck className="w-4 h-4 text-amber shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">LHD &amp; RHD matched</strong> to local laws, plus
                    Djibouti transit support for Ethiopia &amp; South Sudan.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-amber shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Multilingual Desk:</strong> English · Français ·
                    Português · العربية
                  </span>
                </li>
              </ul>
            </div>

            <Link
              href="/contact"
              className="mt-6 mono-label text-xs uppercase font-bold bg-white/10 hover:bg-amber hover:text-[#102035] text-white border border-white/20 hover:border-amber px-4 py-3 rounded-sm text-center transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Request Wholesale Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
