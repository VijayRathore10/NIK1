import Link from 'next/link';
import {
  Anchor,
  ArrowRight,
  Compass,
  Globe2,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  buildBreadcrumbSchema,
  EXPORT_HUBS,
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
  serializeJsonLd,
} from '@/lib/seo';

export const revalidate = 300;

export const metadata = {
  title: 'Africa & Global Commercial Vehicle Export Corridors',
  description:
    'Export-ready brand new Indian trucks, buses, special vehicles, JCB machinery & tractors (LHD & RHD) shipped FOB Mundra / Nhava Sheva to West, Central, East & Southern Africa.',
  alternates: { canonical: '/export' },
  openGraph: {
    type: 'website',
    title: 'Africa & Global Commercial Vehicle Export Corridors | NIK EXPORTS',
    description:
      'LHD & RHD Indian trucks, buses, special application vehicles, JCB machinery, and Mahindra/Swaraj/Sonalika tractors shipped FOB Mundra / Nhava Sheva to Africa.',
    url: '/export',
    images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Africa & Global Commercial Vehicle Export Corridors | NIK EXPORTS',
    description:
      'LHD & RHD Indian trucks, buses, machinery & tractors shipped FOB Mundra / Nhava Sheva to Africa.',
    images: [OG_IMAGE_PATH],
  },
};

export default function ExportDirectoryPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Export Markets', path: '/export' },
  ]);

  return (
    <div className="pt-28 md:pt-32 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <section className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mono-label text-[11px] uppercase text-graphite mb-4 flex items-center gap-1.5"
        >
          <Link href="/" className="hover:text-freight transition-colors">
            Home
          </Link>
          <span className="text-graphite/60">/</span>
          <span className="text-steel font-bold">Export Markets</span>
        </nav>

        {/* Hero Heading */}
        <div className="border-b border-line pb-8 mb-10">
          <p className="mono-label text-xs uppercase text-amber-dark font-bold tracking-widest mb-2 flex items-center gap-2">
            <Globe2 className="w-4 h-4 shrink-0" />
            <span>Direct India OEM Export Desk</span>
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-steel leading-[1.03] mb-4">
            Indian Trucks, Buses &amp; Machinery Export Corridors
          </h1>
          <p className="text-base sm:text-lg text-graphite max-w-4xl leading-relaxed">
            NIK EXPORTS supplies brand-new, export-ready Indian commercial vehicles, special
            application fabrications, construction equipment, and agricultural tractors to importers,
            fleet dealers, logistics operators, and government tenders across Africa—shipped FOB
            Mundra / Nhava Sheva or CIF to your destination port.
          </p>
        </div>

        {/* LHD vs RHD Quick Reference Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          <div className="bg-[#102035] text-paper rounded-xl p-6 border border-paper/10">
            <div className="flex items-center gap-2 text-amber mono-label text-xs uppercase font-bold mb-2">
              <Compass className="w-4 h-4 shrink-0" />
              <span>Left-Hand Drive (LHD) Markets</span>
            </div>
            <h2 className="font-display text-2xl font-bold uppercase text-white mb-2">
              West &amp; Central Africa, Ethiopia, Djibouti &amp; Sudan
            </h2>
            <p className="text-sm text-paper/75 leading-relaxed">
              Factory LHD Tata LPT 1618, Ashok Leyland 1718, Eicher Pro 6018, tippers, 4x4 pickups,
              buses, tankers, and fire trucks engineered for Nigeria, Ghana, Senegal, Côte d’Ivoire,
              Guinea, Sierra Leone, DRC, Cameroon, Congo-Brazzaville, Angola, Ethiopia, Djibouti, and
              Sudan.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-line shadow-2xs">
            <div className="flex items-center gap-2 text-amber-dark mono-label text-xs uppercase font-bold mb-2">
              <Compass className="w-4 h-4 shrink-0" />
              <span>Right-Hand Drive (RHD) Markets</span>
            </div>
            <h2 className="font-display text-2xl font-bold uppercase text-steel mb-2">
              East &amp; Southern Africa Corridors
            </h2>
            <p className="text-sm text-graphite leading-relaxed">
              Factory RHD commercial trucks, Tata Starbus, Ashok Leyland Viking buses, JCB backhoe
              loaders, and Mahindra / Swaraj / Sonalika tractors built for Kenya, Uganda, Tanzania,
              Zambia, Mozambique, Zimbabwe, and Malawi via Mombasa, Dar es Salaam, Beira, and Maputo.
            </p>
          </div>
        </div>

        {/* Hub Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {EXPORT_HUBS.map((hub) => (
            <article
              key={hub.slug}
              className="bg-white rounded-2xl border border-line p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:border-amber-dark/60 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
                  <span className="mono-label text-xs uppercase text-amber-dark font-bold">
                    {hub.regionLabel}
                  </span>
                  <span className="mono-label text-[11px] uppercase px-2.5 py-1 rounded bg-[#102035] text-white font-semibold">
                    {hub.steering}
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-steel mb-3 leading-tight">
                  <Link href={`/export/${hub.slug}`} className="hover:text-amber-dark transition-colors">
                    {hub.headline}
                  </Link>
                </h2>

                <p className="text-sm sm:text-base text-graphite leading-relaxed mb-5">
                  {hub.summary}
                </p>

                <div className="space-y-2 text-xs text-steel/85 border-t border-line/70 pt-4">
                  <p>
                    <strong className="uppercase mono-label text-graphite">Primary Markets: </strong>
                    {hub.tier1Countries.join(', ')}
                  </p>
                  {hub.tier2Countries.length > 0 && (
                    <p>
                      <strong className="uppercase mono-label text-graphite">Additional Coverage: </strong>
                      {hub.tier2Countries.join(', ')}
                    </p>
                  )}
                  <p>
                    <strong className="uppercase mono-label text-graphite">Key Seaports: </strong>
                    {hub.ports.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-line/70 flex items-center justify-between gap-4">
                <Link
                  href={`/export/${hub.slug}`}
                  className="mono-label text-xs uppercase font-bold text-[#102035] hover:text-amber-dark inline-flex items-center gap-2 transition-colors"
                >
                  <span>Open Regional Guide &amp; Models</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-graphite hover:text-steel underline"
                >
                  Get Quote
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Trade & Compliance Summary */}
        <div className="bg-[#102035] text-paper rounded-2xl p-8 sm:p-10 grid md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <Anchor className="w-5 h-5 text-amber shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-xl font-bold uppercase text-white mb-1">
                FOB Mundra &amp; Nhava Sheva
              </h3>
              <p className="text-xs text-paper/75 leading-relaxed">
                Direct port dispatch from India’s two highest-frequency Ro-Ro and container export
                terminals, plus CIF quotations to all major African ports.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-amber shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-xl font-bold uppercase text-white mb-1">
                Djibouti Transit Logistics
              </h3>
              <p className="text-xs text-paper/75 leading-relaxed">
                Dedicated LHD heavy-haulage and tractor-head support for freight companies clearing
                at Port of Djibouti for Ethiopia and South Sudan corridors.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-amber shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-xl font-bold uppercase text-white mb-1">
                Trade Finance &amp; PSI
              </h3>
              <p className="text-xs text-paper/75 leading-relaxed">
                TT and confirmed irrevocable LC accepted (confirmed LC or advance payment required
                for Sudan, South Sudan, Mali, Burkina Faso, Niger, CAR, and Eritrea).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
