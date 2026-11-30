import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Anchor,
  ArrowRight,
  CheckCircle2,
  Compass,
  Globe2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import InquiryForm from '@/components/InquiryForm';
import FaqSection from '@/components/FaqSection';
import { getProducts, getSiteSettings } from '@/lib/data';
import { formatWhatsAppUrl } from '@/lib/validation';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  EXPORT_HUBS,
  getExportHubBySlug,
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
  serializeJsonLd,
} from '@/lib/seo';

export const revalidate = 300;
export const dynamicParams = false;

export async function generateStaticParams() {
  return EXPORT_HUBS.map((hub) => ({ region: hub.slug }));
}

export async function generateMetadata({ params }) {
  const { region } = await params;
  const hub = getExportHubBySlug(region);
  if (!hub) return { title: 'Export Markets' };

  return {
    title: hub.seoTitle,
    description: hub.seoDescription,
    alternates: { canonical: `/export/${hub.slug}` },
    openGraph: {
      type: 'website',
      title: `${hub.seoTitle} | NIK EXPORTS`,
      description: hub.seoDescription,
      url: `/export/${hub.slug}`,
      images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${hub.seoTitle} | NIK EXPORTS`,
      description: hub.seoDescription,
      images: [OG_IMAGE_PATH],
    },
  };
}

export default async function ExportRegionPage({ params }) {
  const { region } = await params;
  const hub = getExportHubBySlug(region);
  if (!hub) return notFound();

  const [allProducts, settings] = await Promise.all([
    getProducts(),
    getSiteSettings(),
  ]);

  // Prioritize catalog vehicles matching this hub's categories, fallback to top 8 units
  const matchingProducts = (allProducts || []).filter((p) => {
    const slug = String(p?.category?.slug || '').toLowerCase();
    return hub.featuredCategories.some((cat) => slug.includes(cat));
  });
  const showcaseProducts = (matchingProducts.length > 0 ? matchingProducts : allProducts || []).slice(0, 8);

  const whatsappUrl = formatWhatsAppUrl(
    settings?.socialLinks?.whatsapp || settings?.contactPhone,
    `Hello NIK EXPORTS, I would like an export quotation for ${hub.shortName} (${hub.steering}).`
  );

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Export Markets', path: '/export' },
    { name: hub.shortName, path: `/export/${hub.slug}` },
  ]);

  const faqSchema = buildFaqSchema(hub.faqs);
  const siblingHubs = EXPORT_HUBS.filter((item) => item.slug !== hub.slug);

  return (
    <div className="pt-28 md:pt-32 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />

      <article className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mono-label text-[11px] uppercase text-graphite mb-4 flex items-center flex-wrap gap-1.5"
        >
          <Link href="/" className="hover:text-freight transition-colors">
            Home
          </Link>
          <span className="text-graphite/60">/</span>
          <Link href="/export" className="hover:text-freight transition-colors">
            Export Markets
          </Link>
          <span className="text-graphite/60">/</span>
          <span className="text-steel font-bold">{hub.shortName}</span>
        </nav>

        {/* Regional Hero Banner */}
        <header className="bg-[#102035] text-paper rounded-2xl p-7 sm:p-10 lg:p-12 mb-12 border border-paper/10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="mono-label text-xs uppercase font-bold text-amber tracking-widest">
              {hub.regionLabel}
            </span>
            <span className="text-paper/30">·</span>
            <span className="inline-flex items-center gap-1.5 mono-label text-[11px] uppercase font-bold px-3 py-1 rounded bg-amber/20 text-amber border border-amber/30">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>{hub.steering}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 mono-label text-[11px] uppercase px-3 py-1 rounded bg-white/10 text-paper/90 border border-white/15">
              <Anchor className="w-3.5 h-3.5 shrink-0" />
              <span>FOB Mundra / Nhava Sheva</span>
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white leading-[1.04] mb-5 max-w-5xl">
            {hub.headline}
          </h1>

          <p className="text-paper/80 text-base sm:text-lg leading-relaxed max-w-4xl mb-7">
            {hub.summary}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#regional-quote"
              className="mono-label text-xs uppercase font-bold bg-amber hover:bg-[#D49912] text-[#102035] px-6 py-3.5 rounded-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>Request {hub.shortName} Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-label text-xs uppercase font-bold bg-[#25D366] hover:bg-[#1EBE5D] text-white px-6 py-3.5 rounded-sm inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Export Desk</span>
            </a>
          </div>
        </header>

        {/* Markets, Ports & Models Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-7 space-y-6">
            {/* Countries & Ports */}
            <div className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-amber-dark mono-label text-xs uppercase font-bold mb-2">
                <Globe2 className="w-4 h-4 shrink-0" />
                <span>Destination Coverage &amp; Seaports</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-steel mb-5">
                Target Countries &amp; Shipping Ports
              </h2>

              <div className="space-y-4 text-sm text-steel/90">
                <div>
                  <h3 className="mono-label text-[11px] uppercase font-bold text-graphite mb-1.5">
                    Primary Markets (High Fleet Demand)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {hub.tier1Countries.map((country) => (
                      <span
                        key={country}
                        className="px-3 py-1 rounded bg-[#F3F1EA] border border-line text-xs font-semibold text-steel"
                      >
                        {country}
                      </span>
                    ))}
                  </div>
                </div>

                {hub.tier2Countries.length > 0 && (
                  <div>
                    <h3 className="mono-label text-[11px] uppercase font-bold text-graphite mb-1.5">
                      Additional &amp; Transit Markets
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {hub.tier2Countries.map((country) => (
                        <span
                          key={country}
                          className="px-3 py-1 rounded bg-white border border-line text-xs font-medium text-graphite"
                        >
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {hub.tier3Countries.length > 0 && (
                  <div>
                    <h3 className="mono-label text-[11px] uppercase font-bold text-graphite mb-1.5">
                      LC / Advance Payment Corridors
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {hub.tier3Countries.map((country) => (
                        <span
                          key={country}
                          className="px-3 py-1 rounded bg-amber/10 border border-amber/30 text-xs font-medium text-steel"
                        >
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-line/80">
                  <h3 className="mono-label text-[11px] uppercase font-bold text-graphite mb-1.5">
                    Primary Seaports &amp; Gateways
                  </h3>
                  <p className="text-sm font-medium text-steel">{hub.ports.join(' · ')}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-line flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-dark shrink-0 mt-0.5" />
                  <p className="text-xs text-graphite leading-relaxed">{hub.paymentNote}</p>
                </div>
              </div>
            </div>

            {/* Popular Models */}
            <div className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-2xs">
              <span className="mono-label text-xs uppercase font-bold text-amber-dark block mb-2">
                Most Requested Units
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-steel mb-4">
                Popular Models Exported to {hub.shortName}
              </h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {hub.popularModels.map((model) => (
                  <li
                    key={model}
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FAF8F5] border border-line/80 text-sm text-steel font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-dark shrink-0 mt-0.5" />
                    <span>{model}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Multilingual Buyer Section (French / Portuguese / Arabic) */}
            {hub.multilingual && hub.multilingual.length > 0 && (
              <div className="space-y-4">
                {hub.multilingual.map((block) => (
                  <section
                    key={block.lang}
                    lang={block.lang}
                    dir={block.dir || 'ltr'}
                    className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-2xs"
                  >
                    <span className="mono-label text-[11px] uppercase font-bold text-amber-dark block mb-2">
                      {block.label}
                    </span>
                    <h2 className="font-display text-2xl font-bold text-steel mb-3">
                      {block.headline}
                    </h2>
                    <p className="text-sm sm:text-base text-graphite leading-relaxed">
                      {block.body}
                    </p>
                  </section>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Sticky Regional Quotation Form */}
          <aside id="regional-quote" className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border-2 border-line shadow-md p-6 sm:p-7">
              <div className="border-b border-line pb-4 mb-5">
                <span className="mono-label text-[11px] uppercase tracking-wider text-amber-dark font-bold block mb-1">
                  {hub.steering} Export Desk
                </span>
                <h2 className="font-display text-2xl font-bold text-steel">
                  Get {hub.shortName} FOB / CIF Pricing
                </h2>
                <p className="text-xs text-graphite mt-1">
                  Share your destination port, model list, and fleet quantity for a same-day
                  proforma quotation.
                </p>
              </div>
              <InquiryForm productName={`${hub.shortName} Export Inquiry (${hub.steeringCode})`} />
            </div>
          </aside>
        </section>

        {/* Live Catalog Units */}
        {showcaseProducts.length > 0 && (
          <section className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-line">
              <div>
                <span className="mono-label text-xs uppercase text-amber-dark font-bold block mb-1">
                  Export-Ready Stock
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-steel">
                  Featured Vehicles &amp; Machinery
                </h2>
              </div>
              <Link
                href="/"
                className="mono-label text-xs uppercase font-bold text-steel hover:text-amber-dark inline-flex items-center gap-1.5"
              >
                <span>Browse Full Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {showcaseProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Regional FAQ Section */}
      <FaqSection
        items={hub.faqs}
        title={`${hub.shortName} Export FAQ`}
        subtitle={`Common questions from fleet buyers, dealers, and logistics operators importing Indian commercial vehicles into ${hub.shortName}.`}
      />

      {/* Other Export Corridors */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 mt-14">
        <h2 className="font-display text-2xl font-bold uppercase text-steel mb-4">
          Explore Other Export Corridors
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {siblingHubs.map((item) => (
            <Link
              key={item.slug}
              href={`/export/${item.slug}`}
              className="bg-white hover:border-amber-dark border border-line rounded-xl p-5 transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <span className="mono-label text-[10px] uppercase text-amber-dark font-bold block">
                  {item.steeringCode}
                </span>
                <span className="font-display text-xl font-bold uppercase text-steel block mt-0.5">
                  {item.shortName}
                </span>
              </div>
              <span className="text-xs mono-label uppercase text-graphite inline-flex items-center gap-1">
                <span>View Corridor</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
