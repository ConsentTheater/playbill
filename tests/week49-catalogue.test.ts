import { expect, it } from 'vitest';
import { loadPlaybill, matchCookie, matchDomain } from '../src/index.js';

const db = loadPlaybill('full');

it('does not attribute generic preferences or tokens to SearXNG by name alone', () => {
  for (const name of ['theme', 'method', 'categories', 'hotkeys', 'safesearch', 'tokens']) {
    expect(matchCookie(db, name)).toBeNull();
  }
});

it.each([
  ['__Host-ghlw', 'GitHub'],
  ['__Secure-ghost-admin-device', 'Ghost Foundation Ltd'],
  ['AADAuth.forms', 'Microsoft'],
  ['WC_identitySignature', 'HCL Technologies'],
  ['BAYEUX_BROWSER', 'CometD'],
  ['pcAuth-userPrefLangTag', 'Genesys'],
  ['pureCloudTheme', 'Genesys'],
  ['CMSVirtualContextIdentity', 'Kentico'],
  ['__profilin', 'MiniProfiler'],
  ['helpiq_session', 'ProProfs'],
  ['helpiq_default_site', 'ProProfs'],
  ['n8n-oidc-id-token', 'n8n'],
])('attributes the exact application cookie %s to its producer', (name, company) => {
  expect(matchCookie(db, name)).toMatchObject({ company, category: 'functional', consent_burden: 'minimal' });
  expect(matchCookie(db, name)?.matchedPattern).toBeUndefined();
});

it('keeps Oracle CkID separate from Rakuten ckid', () => {
  expect(matchCookie(db, 'CkID')).toMatchObject({ company: 'Oracle', category: 'functional', consent_burden: 'minimal' });
  expect(matchCookie(db, 'ckid')).toMatchObject({ company: 'Rakuten Advertising', category: 'advertising', consent_burden: 'required' });
});

it.each([
  ['lihc_auth_*', 'LinkedIn', 'functional', 'minimal'],
  ['RSSO_OIDC_*', 'HelixOps', 'functional', 'minimal'],
  ['LPCID-*', 'LivePerson', 'functional', 'minimal'],
  ['LPCKEY-*', 'LivePerson', 'functional', 'minimal'],
  ['lpTestCookie*', 'LivePerson', 'functional', 'minimal'],
  ['LPSID-*', 'LivePerson', 'analytics', 'required'],
  ['CMSVarAB*', 'Kentico', 'functional', 'contested'],
  ['n8n-form-auth-*', 'n8n', 'functional', 'minimal'],
])('matches %s without broadening its prefix or case', (pattern, company, category, burden) => {
  const prefix = pattern.slice(0, -1);
  const name = `${prefix}review`;
  expect(matchCookie(db, name)).toMatchObject({ company, category, consent_burden: burden, matchedPattern: pattern });
  expect(matchCookie(db, prefix.slice(0, -1))).toBeNull();
  expect(matchCookie(db, name.replace(/[A-Za-z]/, c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()))).toBeNull();
});

it.each(['helpiq_session', 'helpiq_default_site', 'BAYEUX_BROWSER'])(
  'does not generalize a deployment-specific expiry for %s', name => {
    expect(matchCookie(db, name)).not.toBeNull();
    expect(matchCookie(db, name)?.lifetime).toBeUndefined();
  }
);

it('matches pagent SDK descendants without matching unrelated hostnames', () => {
  for (const host of ['pagent.ai', 'cdn.pagent.ai', 'assets.cdn.pagent.ai']) {
    expect(matchDomain(db, host)).toMatchObject({ company: 'aihumin GmbH', category: 'marketing', consent_burden: 'required_strict' });
  }
  expect(matchDomain(db, 'pagent.ai.attacker.example')).toBeNull();
});
