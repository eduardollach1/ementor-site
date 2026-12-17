import { Link } from 'react-router-dom';
import { useMarket } from '../context/MarketContext';
import { APP_PATHS, CONTACT_EMAIL } from '../lib/appFacts';
import { NUMBERS_ARE_YOURS, SAY_NO } from '../lib/copy';

// ── About, rewritten from the app's About page (December 2026) ───────────
//
// "Who is behind it" is the app's text, Eduardo's own words (1 Oct 2026).
//
// Gone, with the reason:
//   - "50% of small businesses fail in year 1": wrong. BLS has about 1 in 5
//     in the first year and about half by year five (the home page links
//     the BLS figures, for the US only).
//   - "82% cite cash flow", "0 affordable AI advisors existed", "$5,000+
//     consulting firm / $400/hour attorney / $300/hour CPA", "dropped 99% in
//     3 years": no source.
//   - The East Palo Alto block (29,000 residents, no chain grocery, $150K
//     average capital, 9 venture types): unsourced and out of date, and it
//     framed a test market as the mission. The mission is Latin America and
//     Africa.
//   - "Serial entrepreneur and business strategist" and "Built by operators,
//     for operators": not Eduardo's words; his are below.

const CONTENT = {
  en: {
    title: 'What eMentor is',
    sub: 'eMentor shows you the numbers for your idea in your city, and says no when the numbers say no.',
    whoLabel: 'Who is behind it',
    whoLine: 'eMentor is built by Eduardo F. Llach in Palo Alto.',
    whoFocus: 'We are focused on helping all entrepreneurs succeed in their ventures. We have started with local solo and micro entrepreneurs in the US (SF Bay Area first), El Salvador (Latin America next), and parts of Africa.',
    whoData: 'We are using available local data for the analysis and recommendations and will expand the dataset as we grow.',
    whoReach: 'You can reach Eduardo at',
    missionLabel: 'Where we’re going',
    mission: 'Our mission markets are Latin America and Africa. The San Francisco Bay Area is a test market: it’s where we can try things fastest, not where we’re aiming.',
    howLabel: 'How we work',
    howTitle: 'Bad news is the product.',
    howIntro: 'A tool that only ever says “looks great” isn’t telling anyone anything. So the app keeps a few rules.',
    rules: [
      ['Every estimate is labelled.', 'Most figures come from public data, not from measuring. Where a figure is checked, the app names its source; where it isn’t, the app marks it as an estimate.'],
      ['When we don’t know, we say so.', 'An honest “we don’t have this yet” beats an invented answer. Where there is no verified figure, there is no figure.'],
      ['We never route around the law.', 'Where a cheaper legal route exists, the app shows it. Where none exists, it says so. It never suggests skipping a permit.'],
    ],
    realTitle: 'What’s real, and what’s a drawing',
    realBody: 'We would rather show you a plan than a button that pretends to work. The app’s own “What eMentor is” page lists every part of eMentor and where it actually stands today: ready, partly built, or designed and not built.',
    realLink: 'See every part and where it stands →',
    notAdvice: 'eMentor gives estimates from public data, and marks which figures are estimates. It is not financial, legal, tax or investment advice. Check with a professional before you sign a lease, borrow, or spend your savings.',
    ctaTitle: 'Talk to us',
    ctaText: ['Write to Eduardo at ', ', or use the contact form.'],
    ctaContact: 'Contact →',
    privacy: 'Privacy and terms',
  },
  es: {
    title: 'Qué es eMentor',
    sub: 'eMentor te muestra los números de tu idea en tu zona, y te dice que no cuando los números dicen que no.',
    whoLabel: 'Quién está detrás',
    whoLine: 'eMentor lo construye Eduardo F. Llach, en Palo Alto.',
    whoFocus: 'Nos enfocamos en ayudar a todos los emprendedores a tener éxito en sus negocios. Empezamos con emprendedores locales que trabajan solos o tienen un micronegocio, en Estados Unidos (primero el Área de la Bahía de San Francisco), El Salvador (y después el resto de América Latina) y partes de África.',
    whoData: 'Usamos los datos locales disponibles para el análisis y las recomendaciones, y ampliaremos esos datos a medida que crezcamos.',
    whoReach: 'Puedes escribirle a Eduardo a',
    missionLabel: 'Hacia dónde vamos',
    mission: 'Nuestros mercados de misión son América Latina y África. El Área de la Bahía de San Francisco es un mercado de prueba: ahí podemos probar cosas más rápido, pero no es nuestro objetivo.',
    howLabel: 'Cómo trabajamos',
    howTitle: 'Las malas noticias son el producto.',
    howIntro: 'Una herramienta que siempre dice «se ve muy bien» no le está diciendo nada a nadie. Por eso la app sigue unas pocas reglas.',
    rules: [
      ['Cada estimado va marcado.', 'La mayoría de las cifras salen de datos públicos, no de mediciones. Cuando una cifra está verificada, la app dice de dónde sale; cuando no, la marca como estimado.'],
      ['Cuando no sabemos, lo decimos.', 'Un «todavía no tenemos esto» honesto vale más que una respuesta inventada. Donde no hay una cifra verificada, no ponemos ninguna.'],
      ['Nunca le damos la vuelta a la ley.', 'Cuando existe un camino legal más barato, la app lo muestra. Cuando no existe, lo dice. Nunca sugiere saltarse un permiso.'],
    ],
    realTitle: 'Qué es real y qué es un dibujo',
    realBody: 'Preferimos mostrarte un plan antes que un botón que aparenta funcionar. La página «Qué es eMentor» de la app muestra cada parte de eMentor y dónde está hoy de verdad: lista, a medias, o diseñada y sin construir.',
    realLink: 'Ver cada parte y dónde está →',
    notAdvice: 'eMentor da estimaciones a partir de datos públicos, y marca qué cifras son estimaciones. No es asesoría financiera, legal, tributaria ni de inversión. Consulta con un profesional antes de firmar un alquiler, pedir un préstamo o gastar tus ahorros.',
    ctaTitle: 'Hablemos',
    ctaText: ['Escríbele a Eduardo a ', ', o usa el formulario de contacto.'],
    ctaContact: 'Contacto →',
    privacy: 'Privacidad y condiciones',
  },
};

export default function About() {
  const { appUrl, lang } = useMarket();
  const t = CONTENT[lang];
  const mail = <a className="inline-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

  // The app's first promise leads the rules; its second (your numbers) ends them.
  const rules = [[SAY_NO[lang].title, SAY_NO[lang].text], ...t.rules, [NUMBERS_ARE_YOURS[lang].title, NUMBERS_ARE_YOURS[lang].text]];

  return (
    <>
      <section className="page-hero">
        <div className="narrow stack">
          <h1 className="h1">{t.title}</h1>
          <p className="lead">{t.sub}</p>
        </div>
      </section>

      {/* ── Who is behind it, and where it is going ── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="narrow stack">
          <article className="card">
            <p className="label-caps">{t.whoLabel}</p>
            <p className="h3">{t.whoLine}</p>
            <p className="text">{t.whoFocus}</p>
            <p className="text">{t.whoData}</p>
            <p className="text">{t.whoReach} {mail}</p>
          </article>
          <article className="card">
            <p className="label-caps">{t.missionLabel}</p>
            <p className="text">{t.mission}</p>
          </article>
        </div>
      </section>

      {/* ── Bad news is the product ── */}
      <section className="section">
        <div className="narrow">
          <div className="section-head">
            <p className="label-caps">{t.howLabel}</p>
            <h2 className="h2">{t.howTitle}</h2>
            <p className="text">{t.howIntro}</p>
          </div>
          <div className="stack">
            {rules.map(([title, text]) => (
              <article className="card card-promise" key={title}>
                <h3 className="h3">{title}</h3>
                <p className="text">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── The app keeps its own build-state list; send people to it ── */}
      <section className="section">
        <div className="narrow">
          <article className="card">
            <h2 className="h2">{t.realTitle}</h2>
            <p className="text">{t.realBody}</p>
            <a className="link" href={appUrl(APP_PATHS.about)}>{t.realLink}</a>
            <p className="note">{t.notAdvice}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="narrow">
          <article className="card home-box">
            <h2 className="h2">{t.ctaTitle}</h2>
            <p className="text">{t.ctaText[0]}{mail}{t.ctaText[1]}</p>
            <div className="btn-row">
              <Link className="btn-primary" to="/contact">{t.ctaContact}</Link>
              <a className="btn-ghost" href={appUrl(APP_PATHS.privacy)}>{t.privacy}</a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
