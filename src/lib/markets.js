// The four countries the app covers. `lang` is the language the site speaks
// for that country; the app is told both, so a visitor who chose El Salvador
// here opens the app in Spanish on El Salvador's numbers.
export const MARKETS = [
  { key: 'us', flag: '🇺🇸', label: 'United States', labelEs: 'Estados Unidos', lang: 'en', appMarket: 'us' },
  { key: 'sv', flag: '🇸🇻', label: 'El Salvador',   labelEs: 'El Salvador',    lang: 'es', appMarket: 'sv' },
  { key: 'ke', flag: '🇰🇪', label: 'Kenya',         labelEs: 'Kenia',          lang: 'en', appMarket: 'ke' },
  { key: 'tz', flag: '🇹🇿', label: 'Tanzania',      labelEs: 'Tanzania',       lang: 'en', appMarket: 'tz' },
];
