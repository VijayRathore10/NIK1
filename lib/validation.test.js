import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeUrl,
  formatWhatsAppUrl,
  isValidEmail,
  sanitizeInquiryPayload,
  sanitizeProductPayload,
  sanitizeSiteSettingsPayload,
  sanitizeDocId,
  sanitizeOrder,
  sanitizeGoogleVerification,
  sanitizeGaMeasurementId,
  getSiteBaseUrl,
} from './validation.js';

test('getSiteBaseUrl defaults to https://www.nikexports.com and ignores ephemeral run.app previews', () => {
  const prevApp = process.env.APP_URL;
  const prevPublic = process.env.NEXT_PUBLIC_SITE_URL;
  delete process.env.APP_URL;
  delete process.env.NEXT_PUBLIC_SITE_URL;
  try {
    assert.equal(getSiteBaseUrl(), 'https://www.nikexports.com');

    process.env.APP_URL = 'https://ais-dev-example.asia-northeast1.run.app';
    assert.equal(getSiteBaseUrl(), 'https://www.nikexports.com');

    process.env.NEXT_PUBLIC_SITE_URL = 'https://nikexports.com/extra';
    assert.equal(getSiteBaseUrl(), 'https://nikexports.com');
  } finally {
    if (prevApp !== undefined) process.env.APP_URL = prevApp;
    else delete process.env.APP_URL;
    if (prevPublic !== undefined) process.env.NEXT_PUBLIC_SITE_URL = prevPublic;
    else delete process.env.NEXT_PUBLIC_SITE_URL;
  }
});

test('sanitizeGoogleVerification accepts raw token, full meta tag, and rejects unsafe values', () => {
  assert.equal(sanitizeGoogleVerification('abcDEF123456_-xyz'), 'abcDEF123456_-xyz');
  assert.equal(
    sanitizeGoogleVerification(
      '<meta name="google-site-verification" content="Token_1234567890-abc" />'
    ),
    'Token_1234567890-abc'
  );
  assert.equal(
    sanitizeGoogleVerification('google-site-verification=DnsToken_99887766'),
    'DnsToken_99887766'
  );
  assert.equal(sanitizeGoogleVerification(''), '');
  assert.equal(sanitizeGoogleVerification('<script>alert(1)</script>'), null);
  assert.equal(sanitizeGoogleVerification('short'), null);
});

test('sanitizeGaMeasurementId normalizes valid GA4 IDs and rejects invalid input', () => {
  assert.equal(sanitizeGaMeasurementId('g-abc12345xy'), 'G-ABC12345XY');
  assert.equal(sanitizeGaMeasurementId(' G-99887766 '), 'G-99887766');
  assert.equal(sanitizeGaMeasurementId(''), '');
  assert.equal(sanitizeGaMeasurementId('UA-123456-1'), null);
  assert.equal(sanitizeGaMeasurementId('G-12<script>'), null);
});

test('sanitizeUrl allows http, https, and relative paths, and blocks unsafe schemes', () => {
  assert.equal(sanitizeUrl('https://nikexports.com/img.png'), 'https://nikexports.com/img.png');
  assert.equal(sanitizeUrl('http://example.com/a'), 'http://example.com/a');
  assert.equal(sanitizeUrl('/uploads/truck.webp'), '/uploads/truck.webp');
  assert.equal(sanitizeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(sanitizeUrl('//evil.example.com/phish'), '');
  assert.equal(sanitizeUrl('/uploads/a.png', { allowRelative: false }), '');
});

test('formatWhatsAppUrl normalizes phone numbers and preserves valid URLs', () => {
  assert.equal(formatWhatsAppUrl('+91-9216915159'), 'https://wa.me/919216915159');
  assert.equal(
    formatWhatsAppUrl('https://wa.me/919216915159', 'Hello'),
    'https://wa.me/919216915159?text=Hello'
  );
  assert.equal(formatWhatsAppUrl('javascript:alert(1)'), 'https://wa.me/919216915159');
});

test('isValidEmail validates basic email formats and rejects invalid values', () => {
  assert.equal(isValidEmail('info@nikexports.com'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('a@b'), false);
  assert.equal(isValidEmail(''), false);
});

test('sanitizeInquiryPayload validates required fields, email, and allowlists fields', () => {
  const missing = sanitizeInquiryPayload({ name: 'Alex', email: 'alex@example.com' });
  assert.ok(missing.error);

  const badEmail = sanitizeInquiryPayload({
    name: 'Alex',
    email: 'invalid',
    message: 'Need pricing',
  });
  assert.ok(badEmail.error);

  const valid = sanitizeInquiryPayload({
    name: '  Alex Buyer  ',
    email: 'alex@example.com',
    phone: '+91 9216915159',
    message: 'Quote for 5 trucks',
    product: 'Tata Prima',
    injectedAdminFlag: true,
  });
  assert.equal(valid.error, undefined);
  assert.deepEqual(valid.data, {
    name: 'Alex Buyer',
    email: 'alex@example.com',
    phone: '+91 9216915159',
    message: 'Quote for 5 trucks',
    product: 'Tata Prima',
  });
});

test('sanitizeProductPayload strips unsafe URLs, enforces limits, and allowlists keys', () => {
  const result = sanitizeProductPayload({
    name: 'Tata Prima 4028.S',
    cardImage: 'javascript:alert(1)',
    gallery: ['javascript:alert(1)', '/uploads/ok.webp'],
    specifications: [
      { label: 'Engine', value: 'Cummins' },
      { label: '', value: '' },
    ],
    extraField: 'drop-me',
  });
  assert.equal(result.error, undefined);
  assert.equal(result.data.cardImage, 'https://picsum.photos/seed/vehicle/800/600');
  assert.deepEqual(result.data.gallery, ['/uploads/ok.webp']);
  assert.equal(result.data.specifications.length, 1);
  assert.equal('extraField' in result.data, false);
});

test('sanitizeSiteSettingsPayload validates email, social links, GSC token, and GA4 ID', () => {
  const bad = sanitizeSiteSettingsPayload({ contactEmail: 'bad-email' });
  assert.ok(bad.error);

  const badGa = sanitizeSiteSettingsPayload({ gaMeasurementId: 'INVALID' });
  assert.ok(badGa.error);

  const badGsc = sanitizeSiteSettingsPayload({ googleSiteVerification: 'bad!!' });
  assert.ok(badGsc.error);

  const ok = sanitizeSiteSettingsPayload({
    contactEmail: 'info@nikexports.com',
    googleSiteVerification: '<meta name="google-site-verification" content="ValidToken_123456" />',
    gaMeasurementId: 'g-test12345',
    socialLinks: {
      whatsapp: 'javascript:alert(1)',
      facebook: 'https://facebook.com/nikexports',
    },
  });
  assert.equal(ok.error, undefined);
  assert.equal(ok.data.socialLinks.whatsapp, '');
  assert.equal(ok.data.socialLinks.facebook, 'https://facebook.com/nikexports');
  assert.equal(ok.data.googleSiteVerification, 'ValidToken_123456');
  assert.equal(ok.data.gaMeasurementId, 'G-TEST12345');
});

test('sanitizeDocId and sanitizeOrder validate IDs and order bounds', () => {
  assert.equal(sanitizeDocId('prod-123_abc'), 'prod-123_abc');
  assert.equal(sanitizeDocId('../escape'), '');
  assert.equal(sanitizeOrder('3'), 3);
  assert.equal(sanitizeOrder(-1), null);
  assert.equal(sanitizeOrder(''), null);
});
