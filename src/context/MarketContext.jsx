import { createContext, useContext, useEffect, useState } from 'react';
import { MARKETS } from '../lib/markets';

const APP_ORIGIN = 'https://app.ementor.ai';
const STORE = 'ementor_site_market';

// ?market=sv wins, so a Spanish link can be shared (www.ementor.ai/?market=sv);
// then the visitor's last choice, so a reload does not drop a Salvadoran
// back into English; then the US.
function initialMarket() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('market');
    const stored = localStorage.getItem(STORE);
    return MARKETS.find(m => m.key === fromUrl) || MARKETS.find(m => m.key === stored) || MARKETS[0];
  } catch {
    return MARKETS[0];
  }
}

const MarketContext = createContext(null);

export function MarketProvider({ children }) {
  const [market, setMarketState] = useState(initialMarket);

  function setMarket(m) {
    setMarketState(m);
    try { localStorage.setItem(STORE, m.key); } catch { /* private mode: the choice lasts this visit */ }
  }

  // The page says which language it is in, so Chrome does not offer to
  // "translate from English" a page that is already in Spanish.
  useEffect(() => {
    document.documentElement.lang = market.lang;
  }, [market.lang]);

  // Every link into the app goes through here, so it always carries the
  // visitor's country and language. A path that already has a query keeps it.
  function appUrl(path = '/') {
    const url = new URL(path, APP_ORIGIN);
    url.searchParams.set('market', market.appMarket);
    url.searchParams.set('lang', market.lang);
    return url.toString();
  }

  const lang = market.lang === 'es' ? 'es' : 'en';
  const marketName = m => (lang === 'es' ? m.labelEs : m.label);

  return (
    <MarketContext.Provider value={{ market, setMarket, MARKETS, appUrl, lang, marketName }}>
      {children}
    </MarketContext.Provider>
  );
}

// eslint-disable-next-line react/only-export-components
export function useMarket() {
  return useContext(MarketContext);
}
