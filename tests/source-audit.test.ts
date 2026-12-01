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

// de network-trace domain signatures
const deDomains = [
  ['adcell.com', 'Firstlead GmbH', 'advertising', 'required_strict', 'https://www.adcell.de/'],
  ['adindex.com', 'adindex GmbH', 'advertising', 'required', 'https://www.adindex.com/terms-and-conditions'],
  ['alfahosting.de', 'Alfahosting GmbH', 'functional', 'minimal', 'https://alfahosting.de/homepage-baukasten/'],
  ['app.ecwid.com', 'Ecwid (Lightspeed)', 'functional', 'contested', 'https://support.ecwid.com/hc/en-us/articles/115004678945-Ecwid-for-any-website'],
  ['arzt-direkt.de', 'zollsoft GmbH', 'functional', 'minimal', 'https://arzt-direkt.de/handbuch/online-terminkalender/ersteinrichtung/'],
  ['averdo.com', 'QE GmbH & Co. KG (averdo)', 'functional', 'minimal', 'http://www.averdo.net/'],
  ['besucherzaehler-kostenlos.de', 'Georg Hartmann', 'data_leak', 'minimal', 'https://www.besucherzaehler-kostenlos.de/'],
  ['chayns-static.space', 'Tobit.Software', 'functional', 'minimal', 'https://tobit.com/chayns'],
  ['check24.net', 'Check24', 'advertising', 'required_strict', 'https://www.check24.net/pp-agb/'],
  ['churchdesk.com', 'ChurchDesk Ltd.', 'functional', 'minimal', 'https://churchdesk.com/en/about/churchdesk'],
  ['cockpit.legal', 'Legalcore AG', 'consent', 'minimal', 'https://www.cockpit.legal/'],
  ['coco-online.de', 'Schlütersche Marketing Holding GmbH & The Digital Architects GmbH', 'functional', 'minimal', 'https://schluetersche.de/auftragsverarbeitung'],
  ['collector.leadinfo.net', 'Leadinfo', 'analytics', 'required_strict', 'https://help.leadinfo.com/en/do-i-have-to-ask-visitors-for-their-consent-before-using-leadinfo'],
  ['contabostorage.com', 'Contabo', 'functional', 'minimal', 'https://docs.contabo.com/docs/storage/object-storage/'],
  ['creativecloud.com', 'Adobe', 'functional', 'minimal', 'https://blog.adobe.com/en/publish/2018/10/15/typekit-is-adobe-fonts'],
  ['digiaccess.org', 'digi·access GmbH', 'functional', 'minimal', 'https://www.digiaccess.org/en/'],
  ['digidor.de', 'digidor GmbH', 'functional', 'minimal', 'https://www.digidor.de/'],
  ['digistore24-scripts.com', 'Digistore24', 'advertising', 'required', 'https://www.digistore24.com/en-ie/'],
  ['dirs21.de', 'TourOnline AG', 'functional', 'minimal', 'https://www.dirs21.de/en/'],
  ['docmedico-rezeption.de', 'DocMedico GmbH', 'functional', 'contested', 'https://www.docmedico.de/integration'],
  ['docmedico.de', 'DocMedico GmbH', 'functional', 'minimal', 'https://www.docmedico.de/'],
  ['docplanner.com', 'Docplanner Group', 'functional', 'minimal', 'https://www.docplanner.com/'],
  ['dovendi.com', 'Dovendi (HJE, Amsterdam)', 'analytics', 'contested', 'https://dovendi.com/en/about-us'],
  ['dr-flex.de', 'Dr. Flex GmbH', 'functional', 'minimal', 'https://dr-flex.de/unternehmen'],
  ['emailsys1a.net', 'Positive Group Deutschland GmbH (rapidmail)', 'marketing', 'contested', 'https://www.rapidmail.com/de/servicedomain/emailsys1a.net'],
  ['feedbackcompany.com', 'The Feedback Company B.V.', 'functional', 'contested', 'https://www.feedbackcompany.com/en-in/privacy-statement/'],
  ['funnelcockpit.com', 'FunnelCockpit (GbR; Just Viral GmbH & Co. KG)', 'marketing', 'contested', 'https://funnelcockpit.com/about/'],
  ['fupa.net', 'FuPa GmbH', 'functional', 'minimal', 'https://widget.fupa.net/'],
  ['gambiohub.com', 'Gambio GmbH', 'functional', 'minimal', 'https://www.gambio.de/hub'],
  ['giantpanda.media', 'Giant Panda LLC', 'advertising', 'required_strict', 'https://giantpanda.com/llms-full.txt'],
  ['haendlerbund.de', 'Händlerbund Legal GmbH', 'data_leak', 'minimal', 'https://www.haendlerbund.de/de/leistungen/vertrauensloesungen'],
  ['heatmap.it', 'Heatmap.com', 'analytics', 'required', 'https://heatmap.it/'],
  ['heyflow.com', 'Heyflow GmbH', 'functional', 'contested', 'https://help.heyflow.com/en/articles/12050858-embedding-inline-or-popup-intro'],
  ['hpage.com', 'hPage', 'functional', 'minimal', 'https://support.hpage.com/en/account/several-websites-in-one-account/'],
  ['imcounter.com', 'ImCounter.com', 'analytics', 'contested', 'https://www.imcounter.com/'],
  ['it-recht-kanzlei.de', 'IT-Recht Kanzlei', 'data_leak', 'minimal', 'https://www.it-recht-kanzlei.de/trust-widget.php'],
  ['jameda-elements.de', 'Jameda GmbH', 'data_leak', 'contested', 'https://www.jameda.de/datenschutz'],
  ['leadinfo.com', 'Leadinfo', 'analytics', 'required_strict', 'https://www.leadinfo.com/en/frequently-asked-questions/'],
  ['livepages.de', 'STRATO GmbH', 'functional', 'minimal', 'https://www.strato.de/faq/homepage-baukasten/Abschaltung-LivePages/'],
  ['medatixx.de', 'medatixx GmbH & Co. KG', 'functional', 'minimal', 'https://arztsoftware.medatixx.de/zusatzloesungen/xwebtermin'],
  ['mywebsite-editor.com', 'IONOS SE', 'functional', 'minimal', 'https://www.ionos.de/hilfe/websites-shops/mywebsite-2008-2017/problemloesungen-fuer-mywebsite-1/unterstuetzte-browser-des-mywebsite-editors/'],
  ['nameshift.com', 'Nameshift.com', 'functional', 'minimal', 'https://buy.nameshift.com/en-us'],
  ['onepage.me', 'Onepage GmbH', 'analytics', 'required', 'https://onepage.io/pricing'],
  ['opentable.de', 'OpenTable', 'functional', 'minimal', 'https://www.opentable.de/restaurant-solutions/'],
  ['parklogic.com', 'ParkLogic Pty Ltd', 'advertising', 'required_strict', 'https://parklogic.com/about-us'],
  ['plentyone.com', 'PlentyONE', 'functional', 'minimal', 'https://knowledge.plentyone.com/de-de/manual/main/artikel/bilder.html'],
  ['privacypolicies.com', 'PrivacyPolicies.com', 'consent', 'minimal', 'https://www.privacypolicies.com/cookie-consent/'],
  ['pro.doctolib.de', 'Doctolib', 'data_leak', 'minimal', 'https://www.doctolib.de/orthopadie/berlin/gerhard-eller'],
  ['provenexpert.com', 'Expert Systems AG', 'functional', 'contested', 'https://developer.provenexpert.com/'],
  ['provenexpert.net', 'Expert Systems AG', 'functional', 'contested', 'https://www.provenexpert.com/en-us/terms-and-conditions-of-use/'],
  ['resmio.com', 'resmio GmbH', 'functional', 'minimal', 'https://www.resmio.com/en/help/first-steps-faq/'],
  ['revive-adserver.net', 'Revive Adserver', 'advertising', 'required_strict', 'https://www.revive-adserver.com/how-to/create-zone-invocation-code/'],
  ['salesviewer.org', 'SalesViewer', 'analytics', 'required', 'https://www.salesviewer.com/en/platform/data-protection/'],
  ['seondf.com', 'SEON', 'functional', 'contested', 'https://docs.seon.io/api-reference/deprecated-versions'],
  ['sharkness-media.de', 'Sharkness Media GmbH & Co. KG', 'functional', 'minimal', 'https://www.sharkness.de/'],
  ['shopvote.de', 'SHOPVOTE', 'data_leak', 'contested', 'https://www.shopvote.de/unternehmen'],
  ['smoobu.com', 'Smoobu', 'functional', 'minimal', 'https://www.smoobu.com/en/booking-system-engine-vacation-rental/'],
  ['superchat.de', 'SuperX GmbH', 'functional', 'contested', 'https://www.superchat.de/produkt/live-chat'],
  ['trustami.com', 'Trustami GmbH', 'functional', 'contested', 'https://www.trustami.com/integration/'],
  ['trustedshops.com', 'Trusted Shops', 'functional', 'contested', 'https://help.etrusted.com/hc/de/articles/23970875894034-Wie-kann-ich-das-Trustbadge-ohne-Plugin-in-meine-Webseite-integrieren'],
  ['trustlocal.de', 'Trustlocal DACH GmbH', 'data_leak', 'contested', 'https://trustlocal.de/blog/fur-unternehmen/trustlocal-bewertungs-widget/'],
  ['verwaltungsportal.de', 'PortUNA Neue Medien GmbH', 'functional', 'minimal', 'https://admin.verwaltungsportal.de/datenschutz'],
  ['website-start.de', 'IONOS SE', 'functional', 'minimal', 'https://www.ionos.de/hilfe/domains/glossar-domain-fachbegriffe-verstaendlich-erklaert/system-domain/'],
  ['wipe.de', 'TENSQUARE GmbH', 'analytics', 'required', 'https://wipe-analytics.de/privacy'],
  ['wkdb-siegel.de', '11880 Internet Services AG', 'data_leak', 'minimal', 'https://business.werkenntdenbesten.de/bewertungsmanagement'],
  ['worldsoft-cms.info', 'Worldsoft AG', 'functional', 'minimal', 'https://www.worldsoft-cms.info/'],
  ['xregional.de', 'xregional.de (Aachen Region publisher)', 'data_leak', 'minimal', 'https://xregional.de/'],
] as const;

it.each(deDomains)(
  'documents observed .de domain family %s', (domain, company, category, burden, docsUrl) => {
    const match = matchDomain(db, domain);
    expect(match).toMatchObject({ company, category, consent_burden: burden });
    expect(match?.docs_url).toBe(docsUrl);
    expect(matchDomain(db, domain + '.attacker.example')).toBeNull();
  }
);

const deOverlaps = [
  ['app.leadinfo.net', { company: 'Leadinfo', category: 'analytics', consent_burden: 'required_strict' }],
  ['cdn.ecwid.com', { company: 'Ecwid (Lightspeed)', category: 'functional', consent_burden: 'contested' }],
  ['cdn.leadinfo.net', { company: 'Leadinfo', category: 'analytics', consent_burden: 'required_strict' }],
  ['www.doctolib.de', { company: 'Doctolib', category: 'analytics', consent_burden: 'required' }],
] as const;

it.each(deOverlaps)(
  'keeps the existing child %s classified by its own entry', (host, expected) => {
    expect(matchDomain(db, host)).toMatchObject(expected);
    expect(matchDomain(db, 'x.' + host)).toMatchObject(expected);
  }
);

it('documents the WP Consent API per-service consent cookie', () => {
  expect(matchCookie(db, 'wp_consent_consented_services')).toMatchObject({
    company: 'WordPress Contributors', category: 'consent', consent_burden: 'minimal',
  });
  expect(matchCookie(db, 'wp_consent_consented_services')?.docs_url).toBe('https://raw.githubusercontent.com/WordPress/wp-consent-level-api/master/inc/api-functions.php');
});
