import HeroSlider from '@/components/HeroSlider';
import CategoryTabsSection from '@/components/CategoryTabsSection';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import AboutSection from '@/components/AboutSection';
import ExportMarketsSection from '@/components/ExportMarketsSection';
import FaqSection from '@/components/FaqSection';
import { getCategories, getProducts, getTestimonials, getSiteSettings } from '@/lib/data';
import {
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
  GLOBAL_FAQ_ITEMS,
  serializeJsonLd,
} from '@/lib/seo';

export const revalidate = 300;

export default async function HomePage() {
  const [categories, products, testimonials, settings] = await Promise.all([
    getCategories(),
    getProducts(),
    getTestimonials(),
    getSiteSettings(),
  ]);

  const organizationSchema = buildOrganizationSchema(settings);
  const websiteSchema = buildWebsiteSchema();
  const faqSchema = buildFaqSchema(GLOBAL_FAQ_ITEMS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />

      {/* 16:10 Hero Slider Section with Transparent Navbar Overlay */}
      <HeroSlider images={settings?.heroImages} tagline={settings?.tagline} />

      {/* Category Tabs & Filtered Product Showcase */}
      <CategoryTabsSection categories={categories} products={products} />

      {/* About NIK EXPORTS Section */}
      <AboutSection />

      {/* Target Africa & Global Export Corridors Section */}
      <ExportMarketsSection />

      {/* Frequently Asked Questions Section */}
      <FaqSection />

      {/* Global Trust & Testimonials */}
      <TestimonialCarousel testimonials={testimonials} />
    </>
  );
}
