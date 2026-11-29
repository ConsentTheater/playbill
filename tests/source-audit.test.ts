import { expect, it } from 'vitest';
import { loadActors, loadPlaybill, matchCookie, matchDomain } from '../src/index.js';

const db = loadPlaybill('full');

it.each(['analytics_session_id', 'analytics_session_id.last_access'])(
  'identifies %s as Segment session state, not proof of replay', (name) => {
    expect(matchCookie(db, name)).toMatchObject({
      company: 'Twilio',
      service: 'Segment Amplitude (Actions) Session Plugin',
      category: 'analytics',
      consent_burden: 'required'
    });
    expect(loadActors(['session_recording']).cookies).not.toHaveProperty(name);
    expect(matchCookie(db, name)?.docs_url).toContain('segmentio/action-destinations/');
  }
);

it.each([
  ['ace-observed.akstat.io', 'Akamai'],
  ['observed.edge.sdk.awswaf.com', 'Amazon Web Services'],
  ['collector-observed.px-cloud.net', 'HUMAN Security']
])('matches documented service subdomains without literal wildcard keys: %s', (hostname, company) => {
  expect(matchDomain(db, hostname)?.company).toBe(company);
  expect(matchDomain(db, hostname + '.attacker.example')).toBeNull();
});

it.each(['ConstructorioID_client_id', 'ConstructorioID_session_id'])(
  'identifies documented cookie-backed Constructor storage: %s', (name) => {
    const match = matchCookie(db, name);
    expect(match).toMatchObject({ company: 'Constructor', category: 'analytics' });
    expect(match?.docs_url).toBe('https://docs.constructor.com/docs/integrating-with-constructor-retrieving-results-integration-approaches-backend-integration-options');
    expect(match?.lifetime).toBeUndefined();
  }
);

it.each([
  'gtm_id', 'ConstructorioID_session',
  'yt-remote-device-id', 'cmp_cv_list', 'ccsid', 'nui'
])('does not publish unproved or storage-only cookie %s', (name) => {
  expect(Object.hasOwn(db.cookies, name)).toBe(false);
});

it('does not publish wildcard keys, extension IDs or customer distributions as domains', () => {
  for (const hostname of [
    '*.akstat.io', '*.edge.sdk.awswaf.com', '*.px-cloud.net',
    'jfoanacamkbfibjbidbmeobmnndfgpca', 'jysk.my.salesforce-scrt.com',
    'mba.firebaseio.com', 'prod-glitr-config.azconfig.io', 'umami.is/api'
  ]) expect(Object.hasOwn(db.domains, hostname)).toBe(false);
});


// ee/is network-trace domain signatures
const eeIsDomains = [
  ['51.la', '51.la', 'analytics', 'contested', 'https://sdk.51.la/js-sdk-pro.min.js'],
  ['askly.me', 'Askly OÜ', 'functional', 'contested', 'https://www.askly.me/en/tutorials'],
  ['browser-update.org', 'Browser-Update.org (open-source project)', 'security', 'minimal', 'https://browser-update.org/'],
  ['choiceqr.com', 'ChoiceQR (Choice)', 'functional', 'minimal', 'https://choiceqr.com/website/'],
  ['editmysite.com', 'Square, Inc. (Weebly)', 'functional', 'contested', 'https://squareup.com/help/us/en/article/8348-set-up-network-requirements-for-square-hardware'],
  ['encore.scdn.co', 'Spotify', 'data_leak', 'minimal', 'https://developer.spotify.com/documentation/embeds/reference/oembed'],
  ['fastly.jsdelivr.net', 'jsDelivr', 'functional', 'minimal', 'https://www.jsdelivr.com/network'],
  ['flagcdn.com', 'Flagpedia.net', 'data_leak', 'minimal', 'https://flagcdn.com/'],
  ['forms-eu1.hscollectedforms.net', 'HubSpot', 'marketing', 'contested', 'https://knowledge.hubspot.com/domains-and-urls/ssl-and-domain-security-in-hubspot'],
  ['geojs.io', 'GeoJS', 'functional', 'minimal', 'https://www.geojs.io/docs/v1/endpoints/geo/'],
  ['ggpht.com', 'Google', 'data_leak', 'minimal', 'https://support.google.com/youtube/answer/2807684?hl=en-GB&co=GENIE.Platform%3DiOS'],
  ['googlevideo.com', 'Google', 'data_leak', 'contested', 'https://knowledge.workspace.google.com/admin/getting-started/set-up-a-google-workspace-host-name-allowlist'],
  ['hsappstatic.net', 'HubSpot', 'functional', 'minimal', 'https://knowledge.hubspot.com/domains-and-urls/ssl-and-domain-security-in-hubspot'],
  ['i.vimeocdn.com', 'Vimeo', 'data_leak', 'contested', 'https://help.vimeo.com/hc/en-us/articles/12426098107793-Network-and-browser-requirements-for-watching-live-events'],
  ['imgur.com', 'Imgur, Inc.', 'data_leak', 'minimal', 'https://apidocs.imgur.com/view/metadata/6YsWHMa'],
  ['in.getclicky.com', 'Clicky', 'analytics', 'contested', 'https://clicky.com/help/custom/manual'],
  ['jit.si', 'Jitsi (8x8, Inc.)', 'functional', 'minimal', 'https://jitsi.org/api/'],
  ['ka-p.fontawesome.com', 'Fonticons', 'functional', 'minimal', 'https://docs.fontawesome.com/web/setup/use-kit'],
  ['lh7-us.googleusercontent.com', 'Google', 'data_leak', 'minimal', 'https://support.google.com/blogger/answer/13656070?hl=en'],
  ['montonio.com', 'Montonio', 'functional', 'minimal', 'https://docs.montonio.com/api/stargate/widgets'],
  ['netdna.bootstrapcdn.com', 'BootstrapCDN (jsDelivr)', 'functional', 'minimal', 'https://www.bootstrapcdn.com/'],
  ['omnisendlink.com', 'Omnisend', 'marketing', 'contested', 'https://omnisendlink.com/'],
  ['open-meteo.com', 'Open-Meteo', 'functional', 'minimal', 'https://open-meteo.com/en/docs'],
  ['otlp-http-production.shopifysvc.com', 'Shopify', 'analytics', 'contested', 'https://shopify.dev/docs/storefronts/hydrogen/analytics'],
  ['panorama.wixapps.net', 'Wix', 'analytics', 'contested', 'https://support.wix.com/ru/article/%D0%BF%D0%BE%D1%87%D0%B5%D0%BC%D1%83-%D1%8F-%D0%BF%D0%BE%D0%BB%D1%83%D1%87%D0%B0%D1%8E-%D0%BE%D1%88%D0%B8%D0%B1%D0%BA%D1%83-yandex-metrica-v2galilcloudwixappsnet-%D0%BF%D1%80%D0%B8-%D0%BE%D1%82%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D0%B8-%D1%81%D0%B0%D0%B9%D1%82%D0%B0-wix'],
  ['parcely.app', 'Parcely', 'functional', 'minimal', 'https://www.parcely.app/'],
  ['reachmill.com', 'ReachMill OÜ', 'marketing', 'contested', 'https://www.reachmill.com/'],
  ['responsivevoice.org', 'ResponsiveVoice', 'functional', 'minimal', 'https://docs.responsivevoice.org/getting-started/quick-start/'],
  ['rum-static.pingdom.net', 'SolarWinds (Pingdom)', 'analytics', 'contested', 'https://documentation.solarwinds.com/en/success_center/pingdom/content/rum/about_rum.htm'],
  ['sender.net', 'Sender', 'marketing', 'contested', 'https://www.sender.net/help/lead-capture/form-troubleshooting/'],
  ['shopify-assets.shopifycdn.com', 'Shopify', 'functional', 'contested', 'https://shopify.dev/docs/apps/build/admin/actions-blocks/connect-app-backend'],
  ['soundestlink.com', 'Omnisend', 'marketing', 'contested', 'https://soundestlink.com/'],
  ['spotifycdn.com', 'Spotify', 'data_leak', 'minimal', 'https://developer.spotify.com/documentation/embeds'],
  ['substackcdn.com', 'Substack, Inc.', 'data_leak', 'minimal', 'https://substack.com/privacy'],
  ['telemetry.jivosite.com', 'JivoChat', 'functional', 'contested', 'https://www.jivochat.com/bugbounty/'],
  ['tildacdn.com', 'Tilda Publishing Ltd.', 'functional', 'contested', 'https://tilda.cc/en/answers/a/geo-redirect-en'],
  ['tildacdn.net', 'Tilda Publishing Ltd.', 'functional', 'contested', 'https://tilda.cc/privacy/'],
  ['video.wixstatic.com', 'Wix', 'functional', 'contested', 'https://support.wix.com/en/article/wix-media-request-replacing-the-staticwixstaticcommedia-part-of-an-image-url-with-your-domain-name'],
  ['wpmucdn.com', 'WPMU DEV (Incsub)', 'analytics', 'contested', 'https://wpmudev.com/docs/wpmu-dev-plugins/wpmu-dev-dashboard-plugin-instructions/'],
  ['www.cloudflare.com', 'Cloudflare', 'functional', 'minimal', 'https://developers.cloudflare.com/fundamentals/reference/cdn-cgi-endpoint/'],
  ['yandex.ee', 'Yandex', 'analytics', 'contested', 'https://yandex.com/support/metrica/en/code/install-counter-csp'],
] as const;

it.each(eeIsDomains)(
  'documents observed domain family %s', (domain, company, category, burden, docsUrl) => {
    const match = matchDomain(db, domain);
    expect(match).toMatchObject({ company, category, consent_burden: burden });
    expect(match?.docs_url).toBe(docsUrl);
    expect(matchDomain(db, domain + '.attacker.example')).toBeNull();
  }
);

const overlappingChildren = [
  ['bi.wixapps.net', { company: 'Wix', category: 'analytics', consent_burden: 'required' }],
  ['cdn.cloudflare.com', { company: 'Cloudflare', category: 'data_leak', consent_burden: 'minimal' }],
  ['cdn.fontawesome.com', { company: 'Fonticons/Font Awesome', category: 'data_leak', consent_burden: 'minimal' }],
  ['cdn.jsdelivr.net', { company: 'jsDelivr', category: 'data_leak', consent_burden: 'minimal' }],
  ['cdnjs.cloudflare.com', { company: 'Cloudflare', category: 'data_leak', consent_burden: 'minimal' }],
  ['challenges.cloudflare.com', { company: 'Cloudflare', category: 'security', consent_burden: 'minimal' }],
  ['code.jivosite.com', { company: 'JivoChat', category: 'functional', consent_burden: 'contested' }],
  ['events.wixapps.net', { company: 'Wix', category: 'analytics', consent_burden: 'required' }],
  ['extensions.shopifycdn.com', { company: 'Shopify', category: 'functional', consent_burden: 'minimal' }],
  ['f.vimeocdn.com', { company: 'Vimeo', category: 'social', consent_burden: 'contested' }],
  ['i.scdn.co', { company: 'Spotify', category: 'data_leak', consent_burden: 'contested' }],
  ['js-eu1.hscollectedforms.net', { company: 'HubSpot', category: 'analytics', consent_burden: 'required' }],
  ['js.hscollectedforms.net', { company: 'HubSpot', category: 'marketing', consent_burden: 'required' }],
  ['ka-f.fontawesome.com', { company: 'Fonticons', category: 'functional', consent_burden: 'minimal' }],
  ['kit.fontawesome.com', { company: 'Fonticons', category: 'functional', consent_burden: 'minimal' }],
  ['lh3.googleusercontent.com', { company: 'Google', category: 'data_leak', consent_burden: 'contested' }],
  ['maxcdn.bootstrapcdn.com', { company: 'StackPath (MaxCDN)', category: 'data_leak', consent_burden: 'minimal' }],
  ['monorail-edge.shopifysvc.com', { company: 'Shopify', category: 'analytics', consent_burden: 'required' }],
  ['pages.cloudflare.com', { company: 'Cloudflare', category: 'data_leak', consent_burden: 'minimal' }],
  ['pro.fontawesome.com', { company: 'Font Awesome', category: 'functional', consent_burden: 'minimal' }],
  ['rum.pingdom.net', { company: 'SolarWinds (Pingdom)', category: 'analytics', consent_burden: 'contested' }],
  ['stackpath.bootstrapcdn.com', { company: 'StackPath', category: 'data_leak', consent_burden: 'minimal' }],
  ['static.getclicky.com', { company: 'Clicky', category: 'data_leak', consent_burden: 'contested' }],
  ['static.wixstatic.com', { company: 'Wix', category: 'data_leak', consent_burden: 'contested' }],
  ['stream.cloudflare.com', { company: 'Cloudflare', category: 'data_leak', consent_burden: 'contested' }],
  ['use.fontawesome.com', { company: 'Fonticons', category: 'functional', consent_burden: 'minimal' }],
] as const;

it.each(overlappingChildren)(
  'keeps the existing child %s and its subdomains classified by their own entry', (host, expected) => {
    expect(matchDomain(db, host)).toMatchObject(expected);
    expect(matchDomain(db, 'x.' + host)).toMatchObject(expected);
  }
);
