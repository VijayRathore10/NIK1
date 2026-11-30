import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXPORT_HUBS,
  GLOBAL_FAQ_ITEMS,
  getExportHubBySlug,
  getCategorySeo,
  inferVehicleBrand,
  buildOrganizationSchema,
  buildWebsiteSchema,
  buildFaqSchema,
  buildBreadcrumbSchema,
  buildProductSchema,
  serializeJsonLd,
} from './seo.js';

test('EXPORT_HUBS covers all 5 Africa & special-vehicle hubs with valid slugs', () => {
  assert.equal(EXPORT_HUBS.length, 5);
  assert.equal(getExportHubBySlug('west-africa')?.steeringCode, 'LHD');
  assert.equal(getExportHubBySlug('central-africa')?.steeringCode, 'LHD');
  assert.equal(getExportHubBySlug('east-africa')?.steeringCode, 'RHD / LHD');
  assert.equal(getExportHubBySlug('southern-africa')?.steeringCode, 'RHD');
  assert.equal(getExportHubBySlug('special-vehicles')?.slug, 'special-vehicles');
  assert.equal(getExportHubBySlug('nonexistent'), null);
});

test('inferVehicleBrand detects major Indian commercial OEMs and falls back safely', () => {
  assert.equal(inferVehicleBrand('Tata LPT 1618 Cargo Truck'), 'Tata Motors');
  assert.equal(inferVehicleBrand('Ashok Leyland 1718 Tipper'), 'Ashok Leyland');
  assert.equal(inferVehicleBrand('Eicher Pro 6018 Haulage'), 'Eicher');
  assert.equal(inferVehicleBrand('JCB 3DX Backhoe Loader'), 'JCB');
  assert.equal(inferVehicleBrand('Mahindra Scorpio Pickup 4x4'), 'Mahindra');
  assert.equal(inferVehicleBrand('Swaraj 744 FE Tractor'), 'Swaraj');
  assert.equal(inferVehicleBrand('Sonalika DI 75 Rx'), 'Sonalika');
  assert.equal(inferVehicleBrand('Custom Water Tanker 10000L'), 'NIK EXPORTS');
});

test('getCategorySeo returns targeted metadata for trucks, buses, machinery, and agriculture', () => {
  const trucks = getCategorySeo('trucks', 'Trucks');
  assert.ok(trucks.description.includes('Tata LPT 1618'));
  assert.ok(trucks.description.includes('FOB Mundra'));

  const buses = getCategorySeo('buses', 'Buses');
  assert.ok(buses.description.includes('Tata Starbus'));

  const machinery = getCategorySeo('heavy-machinery', 'Heavy Machinery');
  assert.ok(machinery.description.includes('JCB'));

  const agri = getCategorySeo('agriculture', 'Agriculture');
  assert.ok(agri.description.includes('Mahindra'));
});

test('JSON-LD builders output valid Schema.org graphs and serialize safely', () => {
  const org = buildOrganizationSchema();
  assert.deepEqual(org['@type'], ['Organization', 'AutoDealer']);
  assert.equal(org.name, 'NIK EXPORTS');
  assert.ok(org.areaServed.includes('Nigeria'));
  assert.ok(org.areaServed.includes('Djibouti'));

  const website = buildWebsiteSchema();
  assert.equal(website['@type'], 'WebSite');

  const faq = buildFaqSchema(GLOBAL_FAQ_ITEMS);
  assert.equal(faq['@type'], 'FAQPage');
  assert.equal(faq.mainEntity.length, GLOBAL_FAQ_ITEMS.length);

  const crumbs = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Export Markets', path: '/export' },
  ]);
  assert.equal(crumbs['@type'], 'BreadcrumbList');
  assert.equal(crumbs.itemListElement[1].position, 2);

  const product = buildProductSchema(
    {
      name: 'Tata LPT 1618',
      slug: 'tata-lpt-1618',
      category: { title: 'Trucks' },
      specifications: [{ label: 'Drive', value: 'LHD / RHD' }],
    },
    'https://www.nikexports.com/og-image.jpg',
    'https://www.nikexports.com'
  );
  assert.equal(product['@type'], 'Product');
  assert.equal(product.brand.name, 'Tata Motors');
  assert.equal(product.additionalProperty[0].name, 'Drive');

  const safe = serializeJsonLd({ text: '</script><script>alert(1)</script>' });
  assert.equal(safe.includes('<'), false);
});
