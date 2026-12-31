# Changelog

All notable changes to `@consenttheater/playbill` are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- The full catalogue adds 15,743 cookie signatures and 2,089 exact domains
  without removing any existing entries.

### Changed

- The `mini` tier's top-company ranking changed. Compared with the previous
  catalogue, 176 cookie signatures and 24 domain keys are no longer in `mini`,
  including Yahoo's `A1` cookie and `advertising.com`. All of those entries
  remain available in `full`. Use `full` if you rely on those matches.

## [0.12.0] - 2026-12-14

### Highlights

The full catalogue now contains **17,372 entries** (9,523 cookie signatures
and 7,849 domains) across 4,629 companies. Since v0.11.0, Playbill has added
5,172 cookie signatures and 953 domains without removing any keys. The new
cookie signatures include 4,865 exact names and 307 wildcard families.

The public API, matcher implementation and Node.js requirement are unchanged.

### Added

- 2,448 functional and 652 security cookie signatures covering sign-in,
  checkout, surveys and application preferences across services including
  SAP, Microsoft, Lucid, Stripe and SurveyMonkey.
- 389 consent cookie signatures, including `wp_consent_consented_services`
  for per-service choices in the WordPress Consent API, and three consent
  domains including `cockpit.legal`.
- 724 advertising cookie signatures and 575 advertising domains for bidding,
  identifier synchronization and ad delivery, including Nexx360, Epom,
  AdDefend and Prebid integrations.
- 691 analytics cookie signatures and 183 measurement domains, including
  Mapp, Zoho PageSense and Daisycon. For 80 hosts, the script served at
  `/trck/etms/eatms.js` identifies easy.MARKETING as the tracking software
  provider, not the domain owner.
- 263 marketing cookie signatures and 20 marketing domains, including Poptin,
  Retail Rocket and the `pagent.ai` experiment SDK.
- Four session recording cookie signatures for SessionCam and Contentsquare,
  plus the `wt_r` cookie for Mapp tag management.
- 153 functional domains, ten `data_leak` request hosts, seven security
  domains, `cloud.51degrees.com` for device detection and `begenuin.com`
  for embedded video and community features.

### Fixed

- CHEQ records now use the same company name, CHEQ AI Technologies. Updated
  the cookie policy links and clarified that `greencolumnart.com` delivers
  CHEQ tags and collects requests.
- Corrected CHEQ cookie lifetimes: `_cq_suid` lasts for the browser session.
  `_cq_duid` lasts three months on older APIs and one year on API v4 or later.

### Acknowledgements

Thanks to **Pasi R.** ([@PasiRuo](https://codeberg.org/PasiRuo)) for documenting
67 hosts and one consent cookie observed on German websites and contributing
regression tests in [#33](https://codeberg.org/ConsentTheater/playbill/pulls/33).

## [0.11.0] - 2026-11-29

### Highlights

The catalogue now contains **11,247 entries** (4,351 cookies + 6,896 domains)
across 3,491 unique companies. Compared with v0.10.0, this release adds 82
cookie signatures and 351 domains, removes one exact cookie key and one
URL-shaped domain key, and grows by 431 entries overall.

### Added

- Consent-state coverage for AdOpt, AppConsent, DataGrail, OneTrust,
  Usercentrics and WP Consent API, plus new CMP delivery domains.
- Cookie signatures for Constructor, RTB House, Keycloak, AWS routing,
  security and browser monitoring.
- Domain coverage for chat, mapping, payments, booking, video and social
  widgets, including Woosmap, MapTiler, Talkdesk, Unzer, Zenchef, TradingView
  and FeedSpring.
- Analytics, campaign and monitoring hosts for Airbrake, AppDynamics, Braze,
  Netcore, Optimove, AnyTrack, Request Metrics and web-push services.
- Domain signatures observed on Estonian and Icelandic websites, including
  shared CDN and embedded-service hosts, from contributor research.

### Fixed

- Replaced the exact `AWSALBAPP-0` cookie entry with the documented
  `AWSALBAPP-*` application-stickiness family, including its purpose and expiry.
- Removed `umami.is/api` from the hostname catalogue: it contains a URL path,
  not a hostname.
- Aligned the `static.getclicky.com` company label with the existing Clicky
  records.

### Changed

- Package metadata names Alex Zappa as the author. The public API, matcher
  implementation and Node.js requirement are unchanged.

### Acknowledgements

Thanks to **Pasi R.** ([@PasiRuo](https://codeberg.org/PasiRuo)) for the researched
cookie and domain additions and the follow-up source and descendant-matching
checks.

## [0.10.0] - 2026-10-26

### Highlights

The catalogue now contains **10,816 entries** (4,270 cookies + 6,546 domains)
across 3,290 unique companies. Compared with v0.9.0, this release adds 384
signatures (150 cookies and 234 domains) and removes three overbroad cookie
patterns, for a net increase of 381 entries.

### Added

- Optional `domainRoles` metadata and the exported `DomainRole` type preserve
  each category definition for hosts with multiple roles. `loadPlaybill()`
  and `loadActors()` retain source categories alongside the existing primary
  domain entry; statistics still count unique hosts, not roles.
- **Functional (32 cookies, 104 domains):** documented resource and platform
  hosts for Duda, Framer, Wix, Webflow, Squarespace, Prismic, Uploadcare,
  WordPress, Microsoft OneCDN, chat, maps, search and video services.
  Cookie coverage includes authentication, language preferences, session
  routing and browser-support checks.
- **Analytics (54 cookies, 47 domains):** Nosto, Meiro, Piano, PixelYourSite,
  Mida, Sophi, New Relic, Datadog, Splunk RUM, Nielsen and mPulse.
  `analytics_session_id` and `analytics_session_id.last_access` identify
  Segment's Amplitude session plugin, not proof of Session Replay; their
  notes distinguish cookie persistence from localStorage.
- **Advertising (13 cookies, 35 domains):** AppLovin Pixel, Adverticum,
  Admixer, MetaRouter, Prebid opt-out state, Teads, Sportradar, Freestar,
  Pubstack, PebblePost, MGID, Rise and other ad-delivery and attribution
  services.
- **Security (33 cookies, 11 domains):** AWS WAF and CloudFront, HUMAN,
  DataDome, Friendly Captcha, Ravelin, TrafficGuard, CHEQ, fraud0,
  authentication tokens and CSRF protection.
- **Marketing (5 cookies, 25 domains):** ActiveCampaign tracking hosts,
  Shopify marketing state, Sailthru, Insider, Voyado Onsite, Samba.ai,
  Braze, Poptin, Pinpoll and other campaign and personalization services.
- **Consent (11 cookies, 7 domains):** Salesforce Lightning and B2C Commerce,
  Commanders Act, TermsFeed, Consentmo, Nosto, Luigi's Box, OneTrust cleanup
  state, WP Consent API and Stefna Moya; Usercentrics, TrustCommander and
  NitroPay CMP endpoints.
- **Data-leak catalogue (3 domains):** specific Webflow and Squarespace
  resource hosts, retained separately from their functional roles.
- **Session recording (2 cookies):** Acoustic Tealeaf `TLTSID` and FullStory
  `fs_lua`.
- **Fingerprinting (1 domain):** `openfpcdn.io`, the FingerprintJS distribution
  CDN. Loading the library does not by itself prove fingerprint collection.
- **Tag management (1 domain):** LiveRamp LaunchPad's
  `launchpad-wrapper.privacymanager.io` wrapper.

### Fixed

- Tier filtering now considers every domain role before choosing a primary.
  A minimal functional role no longer hides an eligible analytics or other
  consent-required role from `core` or `mini`. Full-tier primary precedence
  remains compatible with previous releases.
- Added exact Shopify, Squarespace and Moya cookie identities so lookups
  return their documented purpose, consent burden and lifetime.
- Replaced Marfeel's overbroad `_lv*`, `_s*` and `_ut*` patterns with the
  documented `_nrbic` and `compass_rfv_*` signatures, avoiding attribution
  of unrelated cookies to Marfeel.

### Changed

- Cookie pattern matching accepts only one trailing `*` with a nonempty
  prefix. Embedded or multiple wildcards are ignored rather than treated
  as broader prefixes; exact cookie matches still take priority.

### Acknowledgements

Thanks to **Pasi R.** ([@PasiRuo](https://codeberg.org/PasiRuo)), an independent
researcher, for contributing PRs with researched catalogue additions and fixes
to cookie matching and domain-role handling.

## [0.9.0] - 2026-10-03

### Highlights

Catalogue grew to **10,435 entries** (4,123 cookies + 6,312 domains) across
3,150 unique companies. This release adds 199 new entries — 188 domains and
11 cookies — from six contributor PRs spanning consent platforms, Nordic and
EU SaaS, fraud prevention, and server-side tagging.

### Added

- **Consent platforms (43 domains, 3 cookies)** — the consent category
  doubled in size. New CMPs: CCM19, Clickio, Consent Studio, Consentik,
  Consently, Consentmo, ConsentPro, CookieConfirm, CookieHub, CookieManager.dk,
  CookiePal, Cookie Script, CookieTractor, CoookieMonster, Enzuzo, Gravito,
  Truendo, 2B Advice, Avada, Claspo, Cookie Information, Cookie Reports,
  Cookiebot EU endpoints, FreePrivacyPolicy.com, GoodApps, Hu-manity.co,
  Iubenda, OneTrust EU endpoints, Pandectes, Usercentrics privacy proxy and
  CMP, DQ Communications, Zoho Campaigns CMP, and the legacy IAB Quantcast
  Choice endpoint (`quantcast.mgr.consensu.org`). Plus consent state cookies:
  `cmplz_consent_mode` (Complianz Consent Mode), `gravitosync` (Gravito
  Sync), `_pandectes_gdpr` (Pandectes).
- **Functional (70 domains, 5 cookies)** — a Nordic and EU SaaS cluster:
  chat and support platforms (Giosg, Chatbase, Chatling, Chatra, Finnchat,
  Front AI, GetJenny, ImBox, LiveAgent, Pure Chat, Weply, Telavox, Ninchat,
  VirtuaaliApuri, Zipchat, Charla, Commslayer, Formilla; `giosg_sgid_*`,
  `chatbase_anon_id`, `finqusession`/`_finqu_*`), booking and
  payments (BokaMera, Bókun, Briqpay, Notify Me, Paytrail, Qliro, Qliva,
  RowlyGo), forms and widgets (Basin, Fillout, Buttonizer, POWR, Elfsight,
  LightWidget), e-commerce add-ons
  (GoAffPro, Seal Subscriptions, Synctrack, NoGuess, Cevoid, Searchanise,
  LangShop, AltText.ai, `_wpfuuid` for WPForms), video (Screen9, Wave.video,
  JWX/JW Player, Sketchfab, Videoly), and platform hosts (Odoo, Zoho CRM,
  Genesys Cloud EU, Zendesk Chat legacy, OpenAI Chat CDN, Trustmary,
  ReadSpeaker, GTranslate, Mintt Studio, Bablic).
- **Analytics (27 domains, 2 cookies)** — EU and privacy-focused analytics
  (etracker, Umami Cloud, Rybbit, Nocodelytics, Metrimato,
  Visitor Analytics loadbalancer; `burst_uid` for Burst Statistics,
  `_koko_analytics_pages_viewed` for Koko Analytics), HubSpot EU script
  hosts (js-eu1.hsforms.net, js-eu1.hsadspixel.net,
  js-eu1.usemessages.com, js-eu1.hscollectedforms.net, hubapi.com),
  Klaviyo and Metricool server-side tracking, Fonecta insight, Johku
  Marketplace, Screen9 usage stats, SiteWit, Stellar A/B testing, Pertento,
  Reaktion, Tagomo CMS, Snoobi EU endpoints, Webnode telemetry, Yola
  tracking pixel, UserMaven.
- **Marketing (36 domains, 1 cookie)** — LeadConnector/HighLevel (4 hosts
  plus `msgsndr_id`), Custobar CDP, Echobox publisher automation,
  Mailchimp and MailerLite form CDNs, Leadfeeder (Dealfront), Omnisend
  snippets, OptiMonk, Sleeknote, Reco, Upsales, Attribuly, GoAffPro,
  WonderPush, Yotpo, Klaviyo, and survey/UGC tools (Asklayer, Maze,
  Netigate, EmbedSocial, Curator, Reviewflowz, Tagembed, Wishloop,
  Profitscaler, PromoLayer, SociableKit, Leadcaller, Leader Internet
  SGWidget, Revdot, BOGOS, Click Software).
- **Session recording (6 domains)** — Lucky Orange, Plerdy, Snitcher
  visitor identification, TruConversion, TWIPLA session replay, Visitor
  Analytics.
- **Advertising (3 domains)** — Aditude, Simpli.fi, wetracked.io.
- **Security (1 domain)** — fraud0 fraud detection.
- **Social (1 domain)** — Juicer social media feed.
- **Tag management (1 domain)** — Tracklution server-side tagging.

### Acknowledgements

Huge thanks to **Pasi R.** (Codeberg
[@PasiRuo](https://codeberg.org/PasiRuo)) for six PRs adding 199 verified
entries to this release — measured consent platforms, widget and analytics
hosts, marketing automation, session replay, and fraud prevention,
every record checked against vendor documentation. Contributions like
this are what keep the catalogue growing — thank you.

## [0.8.0] - 2026-09-19

### Highlights

Catalogue grew to **10,236 entries** (4,112 cookies + 6,124 domains) across
3,017 unique companies. This release adds 36 new domain signatures across
five PRs from a single contributor, plus attribution corrections and a
Contentsquare family cleanup.

### Added

- **Analytics (13 domains)** — Microsoft Application Insights
  (applicationinsights.azure.com), Chartbeat beacon, Forsta/Confirmit,
  Datadog EU (datadoghq.eu), Oracle Eloqua (en25.com), Frosmo, Kilkaya
  (k5a.io), Matomo Finland (matomo.digifinland.fi), Yandex
  (mc.yandex.com), React and Share, Splunk (signalfx.com), Siteimprove
  (siteimproveanalytics.io), StatCounter.
- **Advertising (7 domains)** — Google Ad Traffic Quality
  (adtrafficquality.google), Google Tag Services
  (googletagservices.com), Microsoft (bing.net), TikTok
  (analytics-ipv6.tiktokw.us), Livewrapped (lwadm.com), OpenX CDN
  (openxcdn.net), Relevant Digital.
- **Functional (9 domains)** — Nordic and EU SaaS cluster: AddSearch,
  Findkit, Giosg, LeadDesk, Leadoo, Serviceform, Trustindex, TrustMary,
  Videobot.
- **Marketing (6 domains)** — Brevo (Sendinblue), GetSiteControl, Glimr,
  MailMunch, Ortto, Superlines.
- **Consent (1 domain)** — Secure Privacy CMP (secureprivacy.ai).

### Fixed

- `cookie_notice_accepted` reattributed to Hu-manity.co (Cookie Notice /
  Cookie Compliance for WordPress, formerly dFactory). Accept stores
  `true`, reject stores `false`, verified by independent live probes.
- Splunk RUM entries (`splunk_rum_*`, `splunk-rum-collector.com`) now
  point at current help.splunk.com documentation.
- Corrected `ortto.app` and `signalfx.com` docs_url, and aligned
  `siteimproveanalytics.io` consent burden with existing Siteimprove
  entries.
- README "Current stats" table removed — exact counts belong to the
  changelog and to `loadPlaybill('full').stats`, computed from data at
  runtime. This table had drifted twice already.

### Changed

- **Contentsquare products unified.** Hotjar, Heap, ClickTale, and Beamer
  are all Contentsquare products. Their entries now share one company
  name — `Contentsquare` — with the product name in `service` (`Hotjar`,
  `Heap Analytics`, `ClickTale (Contentsquare)`, `Beamer`), so scans
  report one owner instead of several spellings. 89 entries across
  analytics, functional, marketing, and session_recording.
- `hotjar.com` domain reattributed from Beamer to Hotjar (Contentsquare);
  the `_BEAMER_*` cookies keep their own entries.
- Dead documentation links replaced with live pages verified on
  2026-09-19: `docs.contentsquare.com/en/web/cookies/` for
  Contentsquare/ClickTale cookies and the current help.hotjar.com
  "Cookies Set by the Hotjar Tracking Code" article for `_hj*` cookies.

### Acknowledgements

Massive shout-out to **Pasi R.** (Codeberg
[@PasiRuo](https://codeberg.org/PasiRuo)) for their generous
contributions to this release — five PRs adding 36 domain signatures
spanning adtech, RUM, marketing automation, and Nordic/EU SaaS, plus
attribution and documentation fixes. Every record arrives verified
against vendor documentation, with entries dropped when the docs
disappear. Contributions like this are what keep the catalogue growing —
thank you.

## [0.7.0] - 2026-09-05

### Highlights

Consent category grew to 47 cookies / 46 domains / 46 companies. This
release adds 3 new consent cookies and 1 consent domain.

### Added

- **Consent (3 cookies)** — SureCookie session identifier
  (`surecookie_session_id`, Brainstorm Force) and WebToffee GDPR Cookie
  Consent state (`wt_consent`), both reported by Pasi R. — thanks for the
  report and support. Zest CMP per-category consent state (`zest_consent`).
- **Consent (1 domain)** — geo.cookiezest.com, the Zest geo jurisdiction API
  (cookieless edge lookup returning which privacy law applies per region).

### Fixed

- README stats synced to actual data: 10,599 entries (4,208 cookies +
  6,391 domains), 3,003 unique companies.

## [0.6.0] - 2026-07-05

### Highlights

Catalogue grew to **10,595 entries** (4,205 cookies + 6,390 domains). This
release adds 45 new cookie patterns from a gap-filling pass over SaaS,
authentication, CDN, and analytics vendors.

### Added

- **Advertising (31 patterns)** — Beamer in-app messaging (5), SAP Gigya
  identity (4), RD Station marketing automation (6), Bidence DSP (2),
  Leadinfo B2B visitor ID (2), SOVRN header bidding, Trustpilot/Amplitude,
  Between Digital, Media.net, OnAudience, Salesforce (3), Ezoic, Instagram
  Pixel, Active Campaign, FreeWheel.
- **Analytics (3 patterns)** — Google Tag Manager request throttle
  (`_dc_gtm_`), Intercom visitor and session identifiers.
- **Functional (10 patterns)** — Hotjar session/user (`_hjSession_`,
  `_hjSessionUser_`), VWO goal experiments (`_vis_opt_exp_`), Braze user
  storage, Clerk auth, CleanTalk anti-spam, Imperva/Incapsula CDN (2),
  Supabase auth, SAP COPPA age gate.
- **Security (1 pattern)** — ASP.NET Core anti-forgery token.

### Fixed

- **README stats corrected.** The README claimed 14,285 entries and 4,351
  companies — these were inflated from a state where cross-file domain
  collisions were double-counted. Actual counts: 10,595 entries, 3,000
  unique companies.

## [0.5.0] - 2026-06-07

### Highlights

Catalogue grew to **10,550 entries** (4,160 cookies + 6,390 domains). This
release adds 39 new cookie/domain entries from a live-scan gap-filling pass
over major SaaS, martech, e-commerce, and consumer sites, removes one
dangerously over-broad pattern, and corrects two corrupted attributions.

### Added

- **B2B visitor identification / lead scoring** — `snitcher_device_id`
  (Snitcher), `mkjs_user_id` / `mkjs_group_id` / `mkjs_anonymous_id`
  (MadKudu), `wc_visitor` / `wc_client` / `wc_client_current` / `wc_swap`
  (WhatConverts).
- **Marketing attribution** — `flaretrk` (Attributer),
  `__ps_r` / `__ps_sr` / `__ps_lu` / `__ps_slu` / `__ps_fva` / `__ps_did`
  (Podscribe podcast-ad attribution), `partnero_*` (Partnero affiliate /
  referral).
- **Advertising** — `_uetmsclkid` (Microsoft Ads UET click ID), `_twpid`
  (X / Twitter Pixel), `IR_*` (Impact.com), `_yjsu_yjad` (Yahoo Japan Ads).
- **Analytics / experimentation** — `optimizelySession` (Optimizely),
  `sc_is_visitor_unique` (StatCounter), `tk_ai_explat` / `explat_*`
  (Automattic ExPlat).
- **Session recording** — `QuantumMetricSessionID` / `QuantumMetricUserID`
  (Quantum Metric).
- **Security** — `aws-waf-token` (AWS WAF bot-control challenge token).
- **Consent / CMP & functional** — TrustArc cookies (`TAsessionID`,
  `notice_preferences`, `notice_gdpr_prefs`, `cmapi_gtm_bl`,
  `cmapi_cookie_privacy`), `ccpa_applies`, `sensitive_pixel_option(s)`,
  `_wixUIDX` (Wix).
- **Data-leak** — `avatars.githubusercontent.com` (GitHub/Microsoft avatar
  CDN; exposes viewer IP, Gravatar analog).

### Changed

- Repository references now point to Codeberg — active development moved
  there; GitHub is a read-only mirror.
- Minimum Node version raised to 24.

### Fixed

- Corrected two corrupted Awin attributions (`AwinChannelCookie`, `lantern`)
  where the `company` and `lifetime` fields had been swapped during an earlier
  import (`company` read `"29 days"`, `lifetime` read `"Awin"`).

### Removed

- Over-broad `aw*` cookie pattern that matched **any** cookie beginning with
  `aw` and mislabelled it as Awin advertising (`required_strict`). It was
  swallowing unrelated AWS cookies such as `aws-waf-token`. The legitimate
  Awin click cookie `awc` retains its own exact-match entry, so no real
  coverage is lost.

## [0.4.0] - 2026-05-09

### Highlights

Catalogue grew from 8,664 to 10,504 entries (+21%, +1,842). Cookies nearly
doubled (2,340 → 4,119, +76%). 71 long-standing cross-file company-mismatch
attributions reported by `normalize.js` are zeroed out. A focused re-
classification moved 413 confident ad-tech entries (DSPs, SSPs, DMPs,
retargeting networks) from `marketing` to `advertising` with `consent_burden`
upgraded to `required_strict`.

### Data — new entries

- 1,794 new cookies + 131 new domains across `analytics`, `marketing`,
  `functional`, and `security`. See *Acknowledgements* below for the
  upstream community source we want to credit.
- ShortPixel image-optimisation CDN: `shortpixel.ai`, `cdn.shortpixel.ai`,
  `shortpixel.io`, `shortpixel.com`, `api.shortpixel.com`
  (`functional`/`minimal`).

### Data — cross-file company-mismatch cleanup

71 cases of the same cookie/domain key attributed to different companies
across actor files resolved across four root causes:

- **4 self-name-vs-domain** — entries had `company` set to a domain string
  (e.g. `Branch.io`, `Split.io`) instead of the proper company name.
  Domain-named entries removed.
- **8 known-related** — subsidiary / parent / rebrand pairs (Salesforce
  DMP/Krux, Atlassian/Loom, Block/Afterpay, etc.). Canonical attribution
  kept; redundant entries removed.
- **40 name-format-diff** — same company under slightly different formats
  (`Heap` vs `Heap (Contentsquare)`, `Adjust` vs `Adjust (AppLovin)`,
  `OpenStreetMap` vs `OpenStreetMap Foundation`, etc.). Pure category
  disputes — kept the entry in the most accurate category.
- **19 distinct-company** — real attribution conflicts including
  misattributed cookies: `_fs_uid` was attributed to "FullSession" but is
  actually FullStory; `_lr_env_src_ats` to LogRocket but is actually
  LiveRamp ATS; `csrftoken` to Meta but is actually Django; `match.prod
  .bidr.io` to RhythmOne but is actually Beeswax (Comcast); `_lr_env_src
  _ats` to LogRocket but is LiveRamp ATS; `prebid.adnxs.com` re-attributed
  to advertising/Xandr (Microsoft) instead of fingerprinting; `top.mail
  .ru` re-attributed to analytics/MyTracker; `addtl_consent` and
  `usprivacy` re-attributed to consent (IAB-managed signals) rather than
  generic functional.

### Data — ad-tech re-routing

413 entries moved from `marketing.json` → `advertising.json` with
`consent_burden` upgraded to `required_strict`. Affected vendors include
Nexx360, Epsilon, Outbrain, Adform, Yieldmo, Equativ (formerly Smart
AdServer), Adhese, Sonobi, Groovinads, Magnite (formerly Rubicon Project),
Smaato, Perfect Audience, Teads, ID5, PubMatic, Platform161, Ortec,
Seedtag, Lotame, Zeotap, MediaMath, OpenX, Admatic, MediaVine, Audrte,
Acuity, Emetric, 33Across, Atlas, Tappx, Xandr, richAudience, LiveRamp,
JustPremium, LiveIntent, Underdog Media, TripleLift, plus single-entry
confident-ad-tech entries (Snapchat ads, RTB House, Pangle, Vidoomy,
Roku ad-sync, Demandbase, Tapad, ComScore, etc.).

Mixed-type companies (Adobe, Microsoft, Google, Meta, Facebook, LinkedIn,
HubSpot/Clearbit) deliberately **NOT included** — their entries span both
categories and need entry-by-entry review in a future pass.

### Compatibility

No API changes. Two semantic shifts that downstream consumers will
notice:

- 413 entries that previously appeared in `marketing` rollups now appear
  in `advertising`. Consumers filtering by `category === 'marketing'` will
  see fewer results; `advertising` grows by the same amount. The new
  `marketing` set is closer to its label — email/SMS/push, CRM
  automation, lead capture, loyalty programmes — without the ad-tech
  noise.
- Those same 413 entries had `consent_burden: 'required'` and now have
  `consent_burden: 'required_strict'`. UIs that bucket consent burden
  into display levels will see those entries shift up one level. The new
  burden reflects the GDPR posture of these vendors more accurately —
  the old categorisation was a default applied during earlier bulk
  import passes, not editorial intent.

### Acknowledgements

Catalogue informed by
[`jkwakman/Open-Cookie-Database`](https://github.com/jkwakman/Open-Cookie-Database)
(Apache-2.0 — with thanks). Their community-maintained cookie catalogue
contributed 1,794 new cookie + 131 new domain entries to our database in
this release. Their 5-category schema was mapped into our 11-category +
`consent_burden` model, descriptions were retained where accurate, and
941 entries already in our DB were deduplicated. Open-Cookie-Database is
a separate project under different governance — we recommend it directly
to anyone who wants the raw upstream catalogue. Without that work, this
release would have been substantially smaller.

## [0.3.0] - 2026-05-01

### Highlights

This release is a data-quality pass driven by ten end-to-end scans of major B2B
SaaS sites (HubSpot, Salesforce, Adobe, 6sense, Demandbase, ZoomInfo, Clearbit,
Notion, Linear, Airtable, monday.com, ClickUp, Loom, Gong, Mutiny). Every change
below is a real misattribution or omission observed in production traffic, not
speculative cleanup.

### Tooling

- **`scripts/normalize.js` now detects cross-file collisions.** When the same
  cookie name or domain key appears in two or more actor files, the script
  reports each occurrence with file name, attributed company, category, and
  consent burden — and explicitly marks `COMPANY MISMATCH` cases as bugs. The
  alphabetical merge order in `loadPlaybill()` means later files silently
  overwrite earlier ones, which had been hiding wrong attributions for
  high-traffic vendors. The check ran on the existing data and surfaced 109
  cookie + 344 domain collisions as a backlog for future passes.

### Data — wrong attributions corrected

- **`_dd_s` → Datadog Browser SDK** (was DataDome bot protection). Two
  different vendors with confusingly similar `_dd_*` prefixes. `_dd_s` is the
  primary session cookie of the Datadog RUM agent; DataDome's persistent cookie
  is `datadome` and its test cookies use `_dd_cookie_test_*`. Category moves
  from `security/contested` to `analytics/required` — every site running
  Datadog RUM was previously mis-audited as running bot protection.
- **`_gd_session` / `_gd_svisitor` / `_gd_visitor` → 6sense Visitor ID** (was
  "Google Analytics Debug" / `minimal`). Confirmed across 6sense's own site,
  Airtable, Gong, and others — the cookie value matches the `svisitor=`
  parameter on `b.6sc.co` beacons in the same scan window. New burden:
  `required_strict`. The `_gd_visitor` short variant added.
- **`_ttp` → TikTok Pixel** (was Kakao Pixel). `_ttp` is TikTok's primary
  pixel cookie; Kakao uses `_kp_clk` / `_kawlt`. Burden upgraded to
  `required_strict`.
- **`cb_user_id` / `cb_group_id` / `cb_anonymous_id` → HubSpot (Clearbit)
  Reveal** (was Cxense via an over-greedy `cb_*` pattern). The pattern is
  deleted; explicit Clearbit entries take its place. Cxense (Piano DMP) uses
  `cX_*` (capital X), not `cb_`.
- **`ar_debug` → Pinterest Conversion Tag** (was Google). The Chrome
  Attribution Reporting API debug cookie is set per-advertiser by their pixel,
  not by Google directly; the canonical setter is Pinterest's tag.
- **`cg_uuid`, `greencolumnart.com` → CHEQ AI Technologies** (was
  "GreenColumnArt", category `advertising`). `greencolumnart.com` is a CHEQ
  cloak domain (the `ch=cheq4ppc` URL marker is the tell). Category moved to
  `fingerprinting/required_strict`. CHEQ rotates per-tenant cloak domains
  (`obs.<random>`, `ob.<random>`) explicitly to evade tracker blocklists, so
  the entry includes a note about path signatures (`/ct`, `/mon`,
  `/tracker/tc_imp.gif`, `/i/<hex>.js`) for matcher-side detection.
- **`a.usbrowserspeed.com`, `usbrowserspeed.com` → Experian (Tapad)
  Cross-Device Identity** (was New Relic Browser Speed Test, plus a separate
  USBrowserSpeed cookie attribution). Same cloak pattern as CHEQ — the URL
  itself contains `purpose=Retargeting + ID Resolution`, which New Relic
  doesn't do. Tapad was acquired by Experian in 2020. Category moved to
  `fingerprinting/required_strict`.
- **`px.ads.linkedin.com` → LinkedIn (Microsoft) Insight Tag** (was Roku /
  DataXu / Roku OneView). DataXu's real domains are `w55c.net` and
  `dxlive.com`; this entry was simply wrong.
- **`laboratory-anonymous-id` → HubSpot Laboratory** (was "Various / Lab/Testing
  Tools"). HubSpot's internal A/B testing framework.
- **`bb_*` over-greedy Blackboard pattern removed.** It was matching every
  cookie starting with `bb_` as Blackboard LMS, including monday.com's
  internal cookies. No replacement — the correct fix for the surfacing
  cookies needs site-by-site investigation, and a wrong attribution is worse
  than no attribution.

### Data — cross-file duplicates resolved

The losing entry was deleted in each pair so the merger picks the better
attribution. Notable cases:

- `snap.licdn.com` (kept advertising / "LinkedIn Insight Tag", deleted social)
- `alb.reddit.com` (added bare hostname under advertising / Reddit Pixel —
  was previously only matched as `social/contested` via a wrong entry that
  understated the consent burden of conversion pixels)
- `fast.wistia.com` (3-way collision: kept data_leak, deleted analytics + social)
- `tag.demandbase.com` (kept analytics / "Demandbase ABM" with reverse-IP note,
  deleted marketing)
- `secure.adnxs.com` (kept fingerprinting, deleted advertising)
- `js-agent.newrelic.com` (default agent reclassified as `analytics/required`
  RUM, not `session_recording/contested` — replay is a separately-licensed
  feature using `/replay/` paths which retain their entry)

### Data — new entries

**Cookies (previously unmatched in production scans):**

- `_dd_s`, `dd_anonymous_id` (Datadog Browser SDK)
- `_biz_uid`, `_biz_nA`, `_biz_pendingA`, `_biz_flagsA` (Adobe / Bizible / Marketo Measure)
- `pxcts`, `_pxde` (HUMAN / PerimeterX bot defense — extends the existing family)
- `_zitok` (ZoomInfo WebSights first-party visitor token)
- `ttcsid`, `ttcsid_*` (TikTok Conversion Source ID)
- `dicbo_id` (Outbrain click ID)
- `__q_state_*` (Qualified Conversational Sales — pattern with workspace hash)
- `Indr*` (Unify base64-encoded workspace-prefixed cookie variants)
- `mutiny.user.*` (Mutiny B2B website personalization — reverse-IP firmographic)
- `tracking-preferences` (Twilio Segment consent storage)
- `g_state` (Google Sign-In / GSI state)
- `tcm` (Transcend Consent Manager)
- `cookiehub` (CookieHub CMP)
- `hubspot_id_sent` (HubSpot internal flag)
- `cloudfront_viewer_country` (AWS CloudFront geo header echoed to cookie)
- `sequelUserId`, `sequelSessionId`, `sequel-consent` (Sequel.io B2B virtual events)
- `atlCohort`, `atl_session`, `atl_xid.current`, `atl_xid.ts`, `atlUserHash`,
  `__Host-psifi.*` (Atlassian cross-product tracking — covers Loom, Trello,
  and other Atlassian-acquired properties)
- `_otPreferencesSynced`, `ovtc_*` (OneTrust virtual tag capture for SPA
  navigation re-evaluation)

**Domains:**

- `www.google.com/ccm/collect`, `/rmkt/collect`, `/pagead/1p-user-list`,
  `/pagead/1p-conversion`, `/gmp/conversion` — Google Ads first-party endpoints
  used as consent-mode workarounds. Each carries a note explaining the
  `1p-` naming and the role in the Privacy Sandbox transition.
- `pagead2.googlesyndication.com/ccm/collect` — Google Customer Match Connect
  (correctly distinguished from AdSense, which is the bare-hostname entry).
- `fls.doubleclick.net` — Floodlight conversion tracking (subdomain match
  catches per-advertiser hosts like `14611606.fls.doubleclick.net`).
- `sgtm-amer.hubspot.com`, `sgtm-emea.hubspot.com`, `sgtm-apac.hubspot.com` —
  HubSpot's hosted server-side GTM proxies, used to tunnel GA4 hits through
  HubSpot's first-party domain.

### Notes

- The `munchkin.marketo.net` entry now documents that Marketo's bundled JS
  ships JavaScript errors (which can include form values, URL params, and
  DOM content) to Adobe's Sentry tenant `o209747.ingest.us.sentry.io` —
  observed across multiple Marketo customer sites including Adobe's own
  `business.adobe.com`, Airtable, and Gong. This is invisible to most
  privacy reviews and worth surfacing in audit reports.
- Several reverse-IP firmographic vendors (6sense, Demandbase, ZoomInfo,
  Clearbit, Mutiny, Leadfeeder/Dealfront) carry notes about their legal
  posture: company-level identification from IP creates GDPR-personal data
  even on sites with no consent banner.
- The matcher itself was not changed in this release. A separate
  `urlParamPattern` matching feature (for detecting enrichment vendors via
  GA4 `up.db_*` / `up.*_6si` user-property leaks) is on the backlog.

### Compatibility

No breaking API changes. Two semantic changes that downstream consumers may
notice:

- `_dd_s`-using sites will now appear in `analytics/required` rollups instead
  of `security/contested`. If you bucket consent-burden levels into UI bands,
  this will shift Datadog deployments from "minimal concern" toward "consent
  required" — which matches reality.
- The `bb_*` and `cb_*` pattern removals mean cookies that previously matched
  via these patterns will now return `null` from `matchCookie()`. If any
  consumer relied on the old (wrong) attributions, those calls now correctly
  surface as unmatched. Affected real-world cookies were re-attributed where
  the actual vendor was identifiable (Clearbit's `cb_*` family), or left
  unmatched where it wasn't (`bb_visitor_id`).

## [0.2.0] - 2026-04-25

### Breaking changes

This release reframes the data model around **observation** rather than
**judgement**. Two renames and one removal.

#### `severity` → `consent_burden`

Every cookie and domain entry previously carried a `severity` field with
values `critical | high | medium | low`. Those labels read like school
grades and implied a normative judgement that this library has no
business making.

In v0.2.0 the field is renamed to `consent_burden` and the values are
relabeled to describe what the tracker actually demands under GDPR /
ePrivacy:

| Old (`severity`) | New (`consent_burden`) | Meaning                                                         |
|------------------|------------------------|-----------------------------------------------------------------|
| `critical`       | `required_strict`      | Cross-site profiling, ad-tech retargeting, fingerprinting       |
| `high`           | `required`             | Standard analytics / marketing tracking                          |
| `medium`         | `contested`            | Jurisdiction-dependent; treat as consent-required by default     |
| `low`            | `minimal`              | Functional / security / strictly-necessary in most readings     |

The data shape and number of levels are unchanged — only the names.
Migration is a search-and-replace. Tier semantics for `loadPlaybill()`
(`mini` / `core` / `full`) are equivalent, just expressed against the
new field.

#### `scorer` module removed

The entire `scorer` module is gone. That includes:

- `computeScore()`
- `bandForScore()`
- `SEVERITY_WEIGHTS`
- `BANDS`
- Types: `ScoreInput`, `ObservedItem`, `ObservedBanner`, `ScoreResult`,
  `Violation`, `Band`, `BandKey`

The scorer produced a 0–100 compliance number and "compliant /
non-compliant / violating" risk bands for a whole site. That is exactly
the kind of verdict this project does not want to issue on behalf of
its consumers — and it is the work of supervisory authorities and
courts in any case.

If you need a presentation hierarchy in your UI (red / amber / green
status strips, "high risk" badges, etc.), compute it in your own code
from `consent_burden` and `category`. A few lines is all it takes, and
the rule lives in your code where you can change it without a library
release.

The `./scorer` subpath export is also removed from `package.json`.

#### Type exports

Removed: `Severity`, `Band`, `BandKey`, `Violation`, `ScoreResult`,
`ScoreInput`, `ObservedItem`, `ObservedBanner`.

Added: `ConsentBurden`.

Unchanged: `Playbill`, `CookieActor`, `DomainActor`, `CookieMatch`,
`DomainMatch`, `Tier`, `Category`.

### Migration recipe

For most consumers the upgrade is mechanical:

```diff
- import { computeScore, bandForScore } from '@consenttheater/playbill';
+ // Compute your own ranking from match.consent_burden / match.category

- if (match.severity === 'critical') ...
+ if (match.consent_burden === 'required_strict') ...

- type S = Severity;
+ type S = ConsentBurden;
```

If your code previously used `computeScore()` to produce a banner-style
verdict ("compliant / violating"), the simplest replacement is a one-off
function in your own codebase that takes the array of matches and
returns whatever shape your UI expects.

### Internal

- `playbill.version` bumped from `2` to `3` (the in-memory database
  format version, distinct from the package version).
- `scripts/normalize.js` updated to recognise `consent_burden` as a
  meta key when scanning for duplicate entry keys.

## [0.1.2] - 2026-04-23

- Data: regional CDN umbrellas, B2B deanonymisers, Google cross-site leaks
  added to the catalogue.

## [0.1.1] - 2026-04-22

- Data: HubSpot root domains added for regional CDN coverage.

## [0.1.0] - 2026-04-21

- Initial public release.

[Unreleased]: https://codeberg.org/ConsentTheater/playbill/compare/v0.12.0...HEAD
[0.12.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.12.0
[0.11.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.11.0
[0.10.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.10.0
[0.9.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.9.0
[0.8.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.8.0
[0.7.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.7.0
[0.6.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.6.0
[0.5.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.5.0
[0.4.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.4.0
[0.3.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.3.0
[0.2.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.2.0
[0.1.2]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.1.2
[0.1.1]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.1.1
[0.1.0]: https://codeberg.org/ConsentTheater/playbill/releases/tag/v0.1.0
