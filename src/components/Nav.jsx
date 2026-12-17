import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useMarket } from '../context/MarketContext';
import { sendExpansionRequest } from '../lib/leads';

// The bar, as in the app (its home page's bar): the logo on white, the
// country, and the way into the app. On a phone the countries open under the
// bar, in place, and the pages open behind the menu button; both are rows at
// least 44px tall.

const T = {
  en: {
    links: [['/', 'Home'], ['/about', 'About'], ['/how-it-works', 'How it works'], ['/contact', 'Contact']],
    cta: 'Try the app →',
    markets: 'Choose a country',
    menu: 'Menu',
    ask: 'Ask for your country →',
    which: 'Which country?',
    email: 'Email (so we can let you know)',
    send: 'Send',
    sending: 'Sending…',
    retry: 'Try again',
    saved: 'We don’t cover that country yet — we’ve saved it.',
    failed: 'That didn’t save. It said:',
  },
  es: {
    links: [['/', 'Inicio'], ['/about', 'Nosotros'], ['/how-it-works', 'Cómo funciona'], ['/contact', 'Contacto']],
    cta: 'Usar la app →',
    markets: 'Elige un país',
    menu: 'Menú',
    ask: 'Pide tu país →',
    which: '¿Qué país?',
    email: 'Correo (para avisarte)',
    send: 'Enviar',
    sending: 'Enviando…',
    retry: 'Intentar de nuevo',
    saved: 'Todavía no cubrimos ese país — ya lo guardamos.',
    failed: 'No se guardó. Esto dijo:',
  },
};

function Chevron({ open }) {
  return (
    <svg className={`nav-chev${open ? ' nav-chev-open' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

// "Ask for your country": writes a row to the app's Expansion Requests
// table. It used to swallow a failure and say thank you anyway; now the
// visitor sees what went wrong and can send again.
function RequestCountry({ t }) {
  const { market } = useMarket();
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!country.trim() || !email.trim() || sending) return;
    setSending(true);
    setError(null);
    const { ok, detail } = await sendExpansionRequest({
      requested: country.trim(),
      requestType: 'Country',
      email: email.trim(),
      market: market.key,
      source: 'marketing-site/region-picker',
    });
    setSending(false);
    if (ok) setDone(true);
    else setError(detail);
  }

  if (done) return <p className="nav-ask-done" role="status">{t.saved}</p>;

  if (!open) {
    return (
      <button type="button" className="nav-row nav-ask" onClick={() => setOpen(true)}>{t.ask}</button>
    );
  }

  const ready = country.trim() && email.trim() && !sending;
  return (
    <form className="nav-ask-form" onSubmit={submit}>
      <input className="input" placeholder={t.which} aria-label={t.which} value={country} onChange={e => setCountry(e.target.value)} />
      <input className="input" type="email" placeholder={t.email} aria-label={t.email} value={email} onChange={e => setEmail(e.target.value)} />
      <button type="submit" className="btn-primary" disabled={!ready}>{sending ? t.sending : error ? t.retry : t.send}</button>
      {error && <p className="form-error" role="alert">{t.failed} <code>{error}</code></p>}
    </form>
  );
}

function MarketList({ t, onPicked }) {
  const { market, setMarket, MARKETS, marketName } = useMarket();
  return (
    <div className="nav-markets" role="group" aria-label={t.markets}>
      {MARKETS.map(m => (
        <button key={m.key} type="button" className={`nav-row${m.key === market.key ? ' nav-row-on' : ''}`}
          aria-current={m.key === market.key || undefined}
          onClick={() => { setMarket(m); onPicked(); }}>
          <span aria-hidden="true">{m.flag}</span>
          <span>{marketName(m)}</span>
        </button>
      ))}
      <RequestCountry t={t} />
    </div>
  );
}

// Desktop: the countries drop down under the button, which sits at the right
// of the bar, so the list never runs off the screen.
function DesktopPicker({ t }) {
  const { market, marketName } = useMarket();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const outside = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = e => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', outside);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', outside);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="nav-picker">
      <button type="button" className="nav-market-btn" aria-expanded={open} aria-label={`${t.markets}: ${marketName(market)}`}
        onClick={() => setOpen(o => !o)}>
        <span aria-hidden="true">{market.flag}</span>
        <span>{marketName(market)}</span>
        <Chevron open={open} />
      </button>
      {open && (
        <div className="nav-dropdown">
          <MarketList t={t} onPicked={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}

export default function Nav() {
  const { pathname } = useLocation();
  const { market, appUrl, lang, marketName } = useMarket();
  const t = T[lang];
  // On a phone, one panel at a time under the bar: the pages, or the countries.
  const [panel, setPanel] = useState(null);
  const toggle = which => setPanel(p => (p === which ? null : which));

  useEffect(() => { setPanel(null); window.scrollTo(0, 0); }, [pathname]);

  return (
    <header className="nav">
      <div className="wrap nav-bar">
        <Link to="/" className="nav-logo" aria-label="eMentor">
          <img src="/ementor-logo.png" alt="eMentor" />
        </Link>

        <nav className="nav-desktop" aria-label="eMentor">
          {t.links.map(([to, label]) => (
            <Link key={to} to={to} className={`nav-link${pathname === to ? ' nav-link-on' : ''}`}
              aria-current={pathname === to ? 'page' : undefined}>{label}</Link>
          ))}
          <DesktopPicker t={t} />
          <a href={appUrl()} className="btn-primary nav-cta">{t.cta}</a>
        </nav>

        <div className="nav-mobile">
          <button type="button" className="nav-market-btn" aria-expanded={panel === 'markets'}
            aria-label={`${t.markets}: ${marketName(market)}`} onClick={() => toggle('markets')}>
            <span aria-hidden="true">{market.flag}</span>
            <Chevron open={panel === 'markets'} />
          </button>
          <button type="button" className="nav-burger" aria-expanded={panel === 'menu'} aria-label={t.menu}
            onClick={() => toggle('menu')}>
            <span className={panel === 'menu' ? 'nav-burger-x' : ''} aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>

      {panel === 'markets' && (
        <div className="nav-panel">
          <div className="wrap"><MarketList t={t} onPicked={() => setPanel(null)} /></div>
        </div>
      )}
      {panel === 'menu' && (
        <div className="nav-panel">
          <nav className="wrap nav-menu" aria-label="eMentor">
            {t.links.map(([to, label]) => (
              <Link key={to} to={to} className={`nav-row${pathname === to ? ' nav-row-on' : ''}`}
                aria-current={pathname === to ? 'page' : undefined}>{label}</Link>
            ))}
            <a href={appUrl()} className="btn-primary nav-menu-cta">{t.cta}</a>
          </nav>
        </div>
      )}
    </header>
  );
}
