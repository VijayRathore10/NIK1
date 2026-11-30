import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Anchor, ArrowRight, Globe2 } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { getCategoryBySlug, getProductsByCategory, getCategories } from '@/lib/data';
import {
  buildBreadcrumbSchema,
  EXPORT_HUBS,
  getCategorySeo,
  OG_IMAGE_PATH,
  serializeJsonLd,
} from '@/lib/seo';

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const categories = await getCategories();
  return (categories || [])
    .filter((c) => c?.slug)
    .map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: 'Category' };

  const seo = getCategorySeo(category.slug, category.title);
  const ogImg = category.image || OG_IMAGE_PATH;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: {
      type: 'website',
      title: `${seo.title} | NIK EXPORTS`,
      description: seo.description,
      url: `/category/${category.slug}`,
      images: [{ url: ogImg, width: 1200, height: 630, alt: category.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.title} | NIK EXPORTS`,
      description: seo.description,
      images: [ogImg],
    },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const [category, products] = await Promise.all([
    getCategoryBySlug(slug),
    getProductsByCategory(slug),
  ]);

  if (!category) return notFound();

  const seo = getCategorySeo(category.slug, category.title);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: category.title, path: `/category/${category.slug}` },
  ]);

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 pt-28 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mono-label text-[11px] uppercase text-graphite mb-4 flex items-center gap-1.5">
        <Link href="/" className="hover:text-freight transition-colors">
          Home
        </Link>
        <span className="text-graphite/60">/</span>
        <span className="text-steel font-bold">{category.title}</span>
      </nav>

      <div className="border-b border-line pb-8 mb-10">
        <p className="mono-label text-xs uppercase text-amber-dark font-bold mb-2">
          Export-Ready Inventory · India
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold uppercase text-steel mb-4">
          {category.title} for Global Export
        </h1>
        <p className="text-base md:text-lg text-graphite max-w-4xl leading-relaxed">
          {seo.intro}
        </p>

        <div className="mt-5 flex flex-wrap gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white border border-line text-steel font-medium">
            <Globe2 className="w-3.5 h-3.5 text-amber-dark shrink-0" />
            <span>{seo.steeringNote}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white border border-line text-steel font-medium">
            <Anchor className="w-3.5 h-3.5 text-amber-dark shrink-0" />
            <span>FOB Mundra / Nhava Sheva &amp; CIF Africa Seaports</span>
          </span>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-white border border-line rounded-xl p-8 text-center">
          <p className="text-graphite mb-4">
            Units in this category are sourced directly from OEMs on demand. Contact our export desk for current stock and lead times.
          </p>
          <Link
            href="/contact"
            className="mono-label text-xs uppercase font-bold bg-[#102035] hover:bg-[#B69255] text-white px-6 py-3 rounded-sm inline-flex items-center gap-2 transition-colors"
          >
            <span>Request Export Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}

      {/* Regional Export Corridor Links */}
      <div className="mt-16 pt-10 border-t border-line">
        <h2 className="font-display text-2xl font-bold uppercase text-steel mb-4">
          Shipping Corridors for {category.title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {EXPORT_HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/export/${hub.slug}`}
              className="bg-white hover:border-amber-dark border border-line rounded-lg p-4 transition-colors flex flex-col justify-between gap-2"
            >
              <div>
                <span className="mono-label text-[10px] uppercase text-amber-dark font-bold block">
                  {hub.steeringCode}
                </span>
                <span className="font-display text-lg font-bold text-steel block leading-tight mt-0.5">
                  {hub.shortName}
                </span>
              </div>
              <span className="text-[11px] mono-label uppercase text-graphite inline-flex items-center gap-1">
                <span>View Ports</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
