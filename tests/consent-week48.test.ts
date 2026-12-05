import { expect, it } from 'vitest';
import { loadPlaybill, matchCookie, matchDomain } from '../src/index.js';

const db = loadPlaybill('full');
it.each([
  ['datagrail_consent_id', 'DataGrail'],
  ['datagrail_consent_id_s', 'DataGrail'],
  ['datagrail_consent_version', 'DataGrail'],
  ['datagrail_consent_version_s', 'DataGrail'],
  ['OTGPPConsent', 'OneTrust'],
  ['cookiechimp_uuid', 'CookieChimp'],
])('identifies documented consent cookie %s', (name, company) => {
  expect(matchCookie(db, name)).toMatchObject({ company, category: 'consent', consent_burden: 'minimal' });
  expect(matchCookie(db, name)?.description).toBeTruthy();
  expect(matchCookie(db, name)?.matchedPattern).toBeUndefined();
  expect(matchCookie(db, name)?.lifetime).toBeUndefined();
  if (company === 'DataGrail') expect(matchCookie(db, name)?.docs_url).toBe('https://www.datagrail.io/privacy-policy/');
  if (company === 'CookieChimp') expect(matchCookie(db, name)?.docs_url).toBe('https://docs.cookiechimp.com/docs/features/consent-records');
});
it('matches OneTrust site-specific consent cookies without changing the exact base entry', () => {
  expect(matchCookie(db, 'OptanonConsent_n9oO2p')).toMatchObject({ company: 'OneTrust', matchedPattern: 'OptanonConsent_*', category: 'consent' });
  expect(matchCookie(db, 'OptanonConsent')?.matchedPattern).toBeUndefined();
  expect(matchCookie(db, 'OptanonConsentUnrelated')).toBeNull();
});
it('matches the documented CookieChimp widget host', () => {
  expect(matchDomain(db, 'cookiechimp.com')).toMatchObject({ company: 'CookieChimp', category: 'consent', consent_burden: 'minimal' });
});
