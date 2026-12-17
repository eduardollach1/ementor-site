// ── What the site states as fact, and where each one comes from ──────────
//
// The rule is the app's (its CLAUDE.md, "never present an estimate as a
// fact"): every number on this site shows its source on the page, or it is
// not on the page. These are the only numbers left, and each one names where
// it came from so the next person to edit it can check it again.

// Coverage, counted on 17 Dec 2026 from the app's data files, exactly as the
// app's home page counts them ("About these numbers", HomeCards.jsx):
//   us  CITIES.length                          and VENTURE_DISPLAY_NAMES keys
//   sv  DISTRICTS_SV.length (2024 census)      and VENTURE_TO_CATEGORY_SV keys
//   ke  CITIES_KE.length                       and VENTURE_DISPLAY_NAMES_KE keys
//   tz  CITIES_TZ.length                       and VENTURE_DISPLAY_NAMES_TZ keys
// The site cannot import the app's data, so these are copies and will drift
// when the app adds a city or a kind of business. Recount before a release.
export const COVERAGE = {
  us: { places: 34,  kinds: 21, en: 'cities',    es: 'ciudades' },
  sv: { places: 262, kinds: 23, en: 'districts', es: 'distritos' },
  ke: { places: 7,   kinds: 8,  en: 'areas',     es: 'zonas' },
  tz: { places: 6,   kinds: 11, en: 'areas',     es: 'zonas' },
};
export const COVERAGE_AS_OF = { en: 'December 2026', es: 'diciembre de 2026' };
export const MARKET_ORDER = ['us', 'sv', 'ke', 'tz'];

// US survival, the two BLS pages the app's home page links (HomeCards.jsx).
// The site used to say "50% of small businesses fail in year 1"; BLS says
// about 1 in 5 in the first year.
export const BLS_1YR = 'https://www.bls.gov/opub/ted/2024/1-year-survival-rates-for-new-business-establishments-by-year-and-location.htm';
export const BLS_10YR = 'https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm';

// The founder's public address, as on the app's About and Privacy pages.
export const CONTACT_EMAIL = 'eduardo@ementor.ai';

// The home page's "one data point", by country (the app's Welcome.jsx).
export const ONE_POINT = {
  us: { en: 'A friend’s shop. One busy taqueria down the street. What your dad did.', es: 'El negocio de un amigo. Una taquería que siempre está llena. Lo que hacía tu papá.' },
  sv: { en: 'A friend’s shop. The pupusería that is always full. What your dad did.', es: 'El negocio de un amigo. La pupusería que siempre está llena. Lo que hacía tu papá.' },
  ke: { en: 'A friend’s duka. One busy kinyozi on your street. What your father did.', es: 'La duka de un amigo. Una barbería que siempre está llena. Lo que hacía tu papá.' },
};
ONE_POINT.tz = ONE_POINT.ke;

// The paths this site links into, each checked against the app's router
// (src/App.jsx) on 17 Dec 2026.
export const APP_PATHS = {
  home: '/',
  starting: '/wizard/venture', // "I'm thinking about starting something" (Welcome.jsx choose('starting'))
  running: '/my-business',     // "I already run a business" (Welcome.jsx choose('running'))
  about: '/about',             // the app's own page, with every part's build state
  privacy: '/privacy',
};
