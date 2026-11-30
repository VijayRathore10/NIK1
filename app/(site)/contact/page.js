import InquiryForm from '@/components/InquiryForm';
import { getSiteSettings } from '@/lib/data';
import { DEFAULT_SITE_SETTINGS } from '@/lib/validation';
import {
  buildBreadcrumbSchema,
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
  serializeJsonLd,
} from '@/lib/seo';
import { Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

export const revalidate = 300;

export const metadata = {
  title: 'Request an Export Quote — FOB Mundra & CIF Africa',
  description:
    'Request wholesale FOB Mundra / Nhava Sheva or CIF Africa pricing from NIK EXPORTS for brand-new LHD & RHD Indian trucks, buses, JCB machinery, and tractors.',
  alternates: { canonical: '/contact' },
  openGraph: {
    type: 'website',
    title: 'Request an Export Quote | NIK EXPORTS',
    description:
      'Get direct FOB Mundra / Nhava Sheva and CIF port quotations for Indian commercial trucks, buses, special vehicles, construction machinery, and tractors.',
    url: '/contact',
    images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Request an Export Quote | NIK EXPORTS',
    description:
      'Get direct FOB Mundra / Nhava Sheva and CIF port quotations for Indian trucks, buses, JCB machinery, and tractors.',
    images: [OG_IMAGE_PATH],
  },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  const contactEmail = settings?.contactEmail || DEFAULT_SITE_SETTINGS.contactEmail;
  const contactPhone = settings?.contactPhone || DEFAULT_SITE_SETTINGS.contactPhone;
  const contactAddress = settings?.address || DEFAULT_SITE_SETTINGS.address;
  const telHref = `tel:${contactPhone.replace(/[^+\d]/g, '')}`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact & Export Quote', path: '/contact' },
  ]);

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 pt-28 md:pt-32 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#B69255]/15 text-[#8E6F3A] mono-label text-xs uppercase font-bold tracking-widest mb-3 rounded">
        <span>●</span> Direct Export Desk
      </div>
      <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase text-[#102035] mb-4 border-b border-line pb-6">
        Request a Quote &amp; Contact
      </h1>

      <div className="grid lg:grid-cols-12 gap-12 mt-8">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-[#102035]/80 text-base md:text-lg leading-relaxed mb-8">
              Have a fleet requirement for brand-new LHD or RHD commercial trucks, staff or school
              buses, special application vehicles, JCB machinery, or agricultural tractors? Send us
              your destination port and quantities to receive technical spec sheets and competitive
              FOB Mundra / Nhava Sheva or CIF quotations.
            </p>

            <div className="space-y-6 bg-white p-6 md:p-8 rounded-lg border border-line shadow-sm">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded bg-[#B69255]/15 text-[#8E6F3A]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-graphite uppercase text-[11px] mono-label font-bold block">
                    Export Sales Desk
                  </span>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="font-medium text-[#102035] hover:text-[#B69255] transition-colors"
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded bg-[#B69255]/15 text-[#8E6F3A]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-graphite uppercase text-[11px] mono-label font-bold block">
                    Phone / WhatsApp Direct
                  </span>
                  <a
                    href={telHref}
                    className="font-medium text-[#102035] hover:text-[#B69255] transition-colors"
                  >
                    {contactPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded bg-[#B69255]/15 text-[#8E6F3A]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-graphite uppercase text-[11px] mono-label font-bold block">
                    Headquarters &amp; Export Office
                  </span>
                  <p className="font-medium text-[#102035] text-sm leading-relaxed">
                    {contactAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3 p-4 bg-[#102035] text-white rounded-lg">
            <ShieldCheck className="w-6 h-6 text-[#D5B57A] shrink-0" />
            <p className="text-xs text-white/90 leading-snug">
              All commercial shipments include verified Pre-Shipment Inspection (PSI) certificates,
              LHD/RHD destination compliance, and TT / confirmed LC payment support.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white p-6 md:p-10 rounded-lg border border-line shadow-lg">
          <InquiryForm productName="" />
        </div>
      </div>
    </section>
  );
}
