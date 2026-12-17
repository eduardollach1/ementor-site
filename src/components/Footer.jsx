import { Link } from 'react-router-dom';
import { useMarket } from '../context/MarketContext';
import { APP_PATHS, CONTACT_EMAIL } from '../lib/appFacts';

const T = {
  en: {
    // The app's description (its index.html), cut to one line.
    tagline: 'The numbers for your idea in your city, before you spend your savings.',
    site: 'eMentor',
    links: [['/', 'Home'], ['/about', 'About'], ['/how-it-works', 'How it works'], ['/contact', 'Contact']],
    app: 'The app',
    open: 'Open the app',
    privacy: 'Privacy and terms',
    write: 'Write to us',
    // The app's privacy page, word for word.
    notAdvice: 'eMentor gives estimates from public data, and marks which figures are estimates. It is not financial, legal, tax or investment advice.',
  },
  es: {
    tagline: 'Los números de tu idea en tu zona, antes de gastar tus ahorros.',
    site: 'eMentor',
    links: [['/', 'Inicio'], ['/about', 'Nosotros'], ['/how-it-works', 'Cómo funciona'], ['/contact', 'Contacto']],
    app: 'La app',
    open: 'Abrir la app',
    privacy: 'Privacidad y condiciones',
    write: 'Escríbenos',
    notAdvice: 'eMentor da estimaciones a partir de datos públicos, y marca qué cifras son estimaciones. No es asesoría financiera, legal, tributaria ni de inversión.',
  },
};

export default function Footer() {
  const { appUrl, lang } = useMarket();
  const t = T[lang];

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <img src="/ementor-logo.png" alt="eMentor" />
            <p className="text">{t.tagline}</p>
          </div>
          <div className="foot-cols">
            <div className="foot-col">
              <p className="label-caps">{t.site}</p>
              {t.links.map(([to, label]) => <Link key={to} to={to} className="foot-link">{label}</Link>)}
            </div>
            <div className="foot-col">
              <p className="label-caps">{t.app}</p>
              <a href={appUrl(APP_PATHS.home)} className="foot-link">{t.open}</a>
              <a href={appUrl(APP_PATHS.privacy)} className="foot-link">{t.privacy}</a>
              <p className="label-caps" style={{ marginTop: 12 }}>{t.write}</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="foot-link">{CONTACT_EMAIL}</a>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <p className="note">{t.notAdvice}</p>
          <p className="note">© 2026 eMentor</p>
        </div>
      </div>
    </footer>
  );
}
