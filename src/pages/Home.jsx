import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMarket } from '../context/MarketContext';
import { sendLead } from '../lib/leads';
import { APP_PATHS, BLS_10YR, BLS_1YR, COVERAGE, ONE_POINT } from '../lib/appFacts';
import { NUMBERS_ARE_YOURS, SAY_NO } from '../lib/copy';

// ── The home page, rewritten from the app's (December 2026) ──────────────
//
// It opened on "Know your odds. Then improve them." The app dropped that
// line on 23 Sept 2026: the score rates a plan, it is not a probability. The
// headline, the two choices and most sentences below are now the app's own
// (Welcome.jsx, HomeCards.jsx, data/serviceAreas.js, About.jsx), so the site
// and the app say the same thing. What is not built yet sits under "What
// we're building next", as on the app's home page.
//
// Gone, with the reason:
//   - "$0 most of them have ever spent on advice" and "400M+ micro and small
//     businesses": no source the page could show.
//   - "40 venture types across 4 countries": replaced by the app's own count
//     (lib/appFacts.js).
//   - "We never ask what you sell… never for your takings": no longer true.
//     The app keeps an owner's own sales, with their approval; the promise is
//     now what the app's «Mi negocio» says about them.
//   - eM Marketplace and eM Community as if they existed: they are on the
//     app's list of pieces nobody can use yet, and are listed there here.

const CONTENT = {
  en: {
    kicker: 'Thinking about starting a business?',
    title: 'Most businesses are started on one data point.',
    rest: ['eMentor shows you the rest, for your idea in your city', ', and says no when the numbers say no.'],
    starting: 'I’m thinking about starting something',
    running: 'I already run a business',
    fine: 'Free, in a few minutes, in English or Spanish. No account needed.',

    todayLabel: 'In the app today',
    todayTitle: 'What you can use now',
    today: [
      { title: 'Your launch score',
        body: 'Seven factors, scored out of 100, for your venture in your city.',
        note: '70 and up is recommended. The same venture is scored across every city we cover.' },
      { title: 'Break-even — can this work?',
        body: 'What you need weekly to cover costs, before you commit to anything.',
        note: 'And how much you need: what this venture actually takes to launch, and where the number comes from.' },
      { title: 'Ways to improve, ranked by impact',
        body: 'What would make it work better, ordered by what each change is worth per week.',
        note: 'Test it before you commit: a cheap way to find out whether people actually buy.' },
      { title: 'yourMentor',
        body: 'Ask about your business. Your question goes with the business on your screen, so the answer starts from your numbers.',
        note: '“Talk to Eduardo”, in yourMentor, emails the founder your question and a link to your business.' },
      { title: 'My business',
        body: 'For owners in the US and El Salvador: note what you sold and bought each day, and see what you have left against your plan.',
        note: 'In El Salvador you can photograph your notebook: the app reads what you sold each day, and you confirm it.' },
      { title: 'What your record shows a lender',
        body: 'Your operating history, in the form a lender reads it, and a straight answer when borrowing isn’t the right move yet.' },
    ],
    howLink: 'How it works, step by step →',

    whyTitle: 'Why check first',
    whyUS: [{ num: '1 in 5' }, ' new US businesses closes within its first year.'],
    whyOther: 'The expensive mistakes happen before opening day: the lease, the loan and your savings.',
    terms: [
      ['The lease.', 'A space that needs fitting out can cost more than the business itself.'],
      ['The loan.', 'Taken before you know whether the business can cover the payments.'],
      ['Your savings.', 'Spent on a guess you could have checked first.'],
    ],
    tenYears: 'Only about a third are still open ten years later. US Bureau of Labor Statistics',
    link1: '1 year', link10: '10 years',
    noStat: c => `We don’t yet have a verified figure for how many new businesses close in ${c}, so there is none here.`,
    close: 'You can’t control everything. You can check the numbers first: free, in a few minutes.',

    numbersTitle: 'About these numbers',
    numbers: (n, word, kinds) => [{ num: String(n) }, ` ${word} and `, { num: String(kinds) }, ' kinds of business, from public data, with every estimate labelled.'],
    real: 'The numbers here are real. They are not yet as deep as we would like them.',
    missing: 'What we don’t yet have: foot traffic on your street, what your suppliers actually charge, what the unit next door rents for. Those come from people running the business, and the next version is built on them.',
    realSV: 'We also measure on the street.',
    missingSV: 'Besides El Salvador’s public data, eMentor runs its own census: a team counts customers, writes down prices and rents, and talks with owners. The census never asks what a business sells. Every score says which sources it uses and how confident we are in it: the closer the data is to that business and that place, the higher the confidence.',
    asOf: c => `${c}, counted from the app in December 2026.`,

    nextTitle: 'What we’re building next',
    next: [{ num: '6' }, ' pieces nobody can use yet.'],
    nextLead: 'None of these is built yet.',

    promisesTitle: 'Two promises',

    invLabel: 'For investors and partners',
    invTitle: 'Early, and honest about it.',
    invText: 'eMentor is a working app, being tested with business owners in El Salvador and the San Francisco Bay Area. Our mission markets are Latin America and Africa; the Bay Area is where we test fastest.',
    invCta: 'Get in touch →',
    invLink: 'What eMentor is',

    ctaTitle: 'Start in the app, or leave your email.',
    ctaSub: 'The app is free and needs no account. Leave your name and email, and we’ll write when there’s something new.',
    namePh: 'Your name',
    emailPh: 'your@email.com',
    send: 'Send',
    sending: 'Sending…',
    error: 'That did not save. Please tell us what this says, or just start in the app:',
    success: 'Got it, thank you.',
    openApp: 'Open the app →',
  },
  es: {
    kicker: '¿Pensando en empezar un negocio?',
    title: 'La mayoría de los negocios empiezan con un solo dato.',
    rest: ['eMentor te muestra el resto, para tu idea en tu zona', ', y te dice que no cuando los números dicen que no.'],
    starting: 'Estoy pensando en empezar algo',
    running: 'Ya tengo un negocio',
    fine: 'Gratis, en unos minutos, en español o en inglés. Sin crear una cuenta.',

    todayLabel: 'En la app hoy',
    todayTitle: 'Lo que puedes usar ya',
    today: [
      { title: 'Tu puntaje de lanzamiento',
        body: 'Siete factores, sobre 100, para tu negocio en tu zona.',
        note: '70 o más es recomendable. El mismo negocio se puntúa en cada zona que cubrimos.' },
      { title: 'Punto de equilibrio — ¿esto puede funcionar?',
        body: 'Cuánto necesitas por semana para cubrir costos, antes de comprometerte a nada.',
        note: 'Y cuánto necesitas: lo que de verdad cuesta arrancar este negocio, y de dónde sale ese número.' },
      { title: 'Formas de mejorar, ordenadas por impacto',
        body: 'Lo que lo haría funcionar mejor, ordenado por lo que vale cada cambio por semana.',
        note: 'Pruébalo antes de comprometerte: una forma barata de saber si la gente de verdad compra.' },
      { title: 'tuMentor',
        body: 'Pregúntale sobre tu negocio. Tu pregunta va con el negocio que tienes en pantalla, así la respuesta parte de tus números.',
        note: '«Habla con Eduardo», en tuMentor, le envía al fundador tu pregunta y un enlace a tu negocio.' },
      { title: 'Mi negocio',
        body: 'Para dueños en Estados Unidos y El Salvador: anota lo que vendiste y compraste cada día, y mira cuánto te queda frente a tu plan.',
        note: 'En El Salvador puedes tomarle foto a tu cuaderno: la app lee lo que vendiste cada día y tú lo confirmas.' },
      { title: 'Qué le muestra tu historial a un prestamista',
        body: 'Tu historial de operación, en la forma en que lo lee un prestamista, y una respuesta franca cuando pedir prestado todavía no es lo correcto.' },
    ],
    howLink: 'Cómo funciona, paso a paso →',

    whyTitle: 'Por qué revisar antes',
    whyUS: [{ num: '1 de cada 5' }, ' negocios nuevos en EE. UU. cierra en su primer año.'],
    whyOther: 'Los errores caros pasan antes de abrir: el local, el préstamo y tus ahorros.',
    terms: [
      ['El local.', 'Un local que hay que adecuar puede costar más que el negocio mismo.'],
      ['El préstamo.', 'Sacado antes de saber si el negocio puede pagar las cuotas.'],
      ['Tus ahorros.', 'Gastados en una corazonada que podías revisar antes.'],
    ],
    tenYears: 'Solo cerca de un tercio sigue abierto diez años después. Oficina de Estadísticas Laborales de EE. UU.',
    link1: '1 año', link10: '10 años',
    noStat: c => `Todavía no tenemos una cifra verificada de cuántos negocios nuevos cierran en ${c}, así que aquí no ponemos ninguna.`,
    close: 'No puedes controlar todo. Sí puedes revisar los números primero: gratis, en unos minutos.',

    numbersTitle: 'Sobre estos números',
    numbers: (n, word, kinds) => [{ num: String(n) }, ` ${word} y `, { num: String(kinds) }, ' tipos de negocio, con datos públicos, y cada estimado marcado.'],
    real: 'Los números acá son reales. Todavía no son tan profundos como quisiéramos.',
    missing: 'Lo que todavía no tenemos: cuánta gente pasa por tu cuadra, qué te cobran de verdad tus proveedores, en cuánto se alquila el local de al lado. Eso sale de quien tiene el negocio, y es sobre lo que se construye la siguiente versión.',
    realSV: 'También medimos en la calle.',
    missingSV: 'Además de los datos públicos de El Salvador, eMentor hace su propio censo: un equipo cuenta clientes, anota precios y rentas, y conversa con los dueños. En el censo nunca le preguntamos a un negocio cuánto vende. Cada puntaje dice qué fuentes usa y cuánta confianza le tenemos: cuanto más cerca de ese negocio y de ese lugar están los datos, mayor es la confianza.',
    asOf: c => `${c}, contado en la app en diciembre de 2026.`,

    nextTitle: 'Lo que estamos construyendo',
    next: [{ num: '6' }, ' piezas que nadie puede usar todavía.'],
    nextLead: 'Nada de esto está listo todavía.',

    promisesTitle: 'Dos promesas',

    invLabel: 'Para inversionistas y socios',
    invTitle: 'Estamos empezando, y lo decimos.',
    invText: 'eMentor es una app que ya funciona, y la estamos probando con dueños de negocios en El Salvador y en el Área de la Bahía de San Francisco. Nuestros mercados de misión son América Latina y África; el Área de la Bahía es donde probamos más rápido.',
    invCta: 'Escríbenos →',
    invLink: 'Qué es eMentor',

    ctaTitle: 'Empieza en la app, o déjanos tu correo.',
    ctaSub: 'La app es gratis y no necesitas cuenta. Déjanos tu nombre y tu correo, y te escribimos cuando haya algo nuevo.',
    namePh: 'Tu nombre',
    emailPh: 'tu@correo.com',
    send: 'Enviar',
    sending: 'Enviando…',
    error: 'No se guardó. Cuéntanos qué dice esto, o empieza directo en la app:',
    success: 'Recibido, gracias.',
    openApp: 'Abrir la app →',
  },
};

// The app's list of pieces nobody can use yet (HomeCards.jsx FEATURES),
// word for word, with El Salvador's own line for street data.
const FEATURES = [
  { key: 'mentors', en: ['Real mentors who see your numbers', 'Specialists working from your actual figures, not generic advice.'],
    es: ['Mentores reales que ven tus números', 'Especialistas trabajando con tus cifras reales, no consejos genéricos.'] },
  { key: 'localdata', en: ['Data from your own street', 'Foot traffic, supplier prices and available spaces, gathered on the ground.'],
    es: ['Datos de tu propia cuadra', 'Cuánta gente pasa, qué cobran los proveedores y qué locales hay, levantado en la calle.'],
    sv: {
      en: ['Data from your own street', 'Customers, prices and premises on your own block, measured by the eMentor census.'],
      es: ['Datos de tu propia cuadra', 'Clientes, precios y locales de tu propia cuadra, medidos por el censo de eMentor.'],
    } },
  { key: 'doneforyou', en: ['Work done for you', 'Your Google listing, your ads, reordering and payments: handled, not explained.'],
    es: ['Trabajo que hacemos por ti', 'Tu ficha en Google, tus anuncios, la reposición y los pagos: resueltos, no explicados.'] },
  { key: 'lendermatch', en: ['Matched to a lender', 'Your record taken to a lender who fits, when borrowing makes sense.'],
    es: ['Te conectamos con un prestamista', 'Tu historial llevado al prestamista indicado, cuando pedir prestado tiene sentido.'] },
  { key: 'marketplace', en: ['eM Marketplace', 'Trusted suppliers at better prices.'],
    es: ['eM Marketplace', 'Proveedores confiables a mejor precio.'] },
  { key: 'community', en: ['eM Community', 'Ask people who have done it. What you share never reaches a competitor nearby.'],
    es: ['eM Community', 'Pregúntale a quien ya lo hizo. Lo que compartes nunca llega a alguien que te haría competencia cerca.'] },
];

// A sentence with its figures in the app's figure face (DM Mono).
function Sentence({ parts }) {
  return parts.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span> : <span key={i} className="num">{p.num}</span>));
}

export default function Home() {
  const { market, appUrl, lang, marketName } = useMarket();
  const t = CONTENT[lang];
  const isUS = market.key === 'us';
  const isSV = market.key === 'sv';
  const onePoint = (ONE_POINT[market.key] || ONE_POINT.us)[lang];
  const cover = COVERAGE[market.key] || COVERAGE.us;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || sending) return;
    setSending(true);
    setError(null);
    const { ok, detail } = await sendLead({
      name: name.trim(),
      email: email.trim(),
      source: 'website — home',
      notes: `Market: ${market.label}`,
    });
    setSending(false);
    if (ok) setSubmitted(true);
    else setError(detail);
  }

  return (
    <>
      {/* ── The headline and the two choices, as on the app's home page ── */}
      <section className="home-hero">
        <div className="wrap">
          <div className="stack">
            <p className="label-caps">{t.kicker}</p>
            <h1 className="home-title">{t.title}</h1>
            <p className="lead">{onePoint} <b>{t.rest[0]}</b>{t.rest[1]}</p>
            <div className="home-forks">
              <a className="btn-primary" href={appUrl(APP_PATHS.starting)}>{t.starting}{'\u00a0'}→</a>
              <a className="btn-secondary" href={appUrl(APP_PATHS.running)}>{t.running}{'\u00a0'}→</a>
            </div>
            <p className="note">{t.fine}</p>
          </div>
        </div>
      </section>

      {/* ── What the app does today ── */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="label-caps">{t.todayLabel}</p>
            <h2 className="h2">{t.todayTitle}</h2>
          </div>
          <div className="grid">
            {t.today.map(c => (
              <article className="card" key={c.title}>
                <h3 className="h3">{c.title}</h3>
                <p className="card-sentence">{c.body}</p>
                {c.note && <p className="note">{c.note}</p>}
              </article>
            ))}
          </div>
          <Link to="/how-it-works" className="link" style={{ marginTop: 8 }}>{t.howLink}</Link>
        </div>
      </section>

      {/* ── Why check first, and what the numbers are made of ── */}
      <section className="section">
        <div className="wrap grid-2">
          <article className="card">
            <p className="label-caps">{t.whyTitle}</p>
            <p className="card-sentence">{isUS ? <Sentence parts={t.whyUS} /> : t.whyOther}</p>
            <ul className="home-terms">
              {t.terms.map(([b, rest]) => <li key={b}><b>{b}</b> {rest}</li>)}
            </ul>
            {isUS
              ? <p className="note">{t.tenYears} (<a className="inline-link" href={BLS_1YR} target="_blank" rel="noopener noreferrer">{t.link1}</a>, <a className="inline-link" href={BLS_10YR} target="_blank" rel="noopener noreferrer">{t.link10}</a>).</p>
              : <p className="note">{t.noStat(marketName(market))}</p>}
            <p className="text">{t.close}</p>
          </article>

          <article className="card">
            <p className="label-caps">{t.numbersTitle}</p>
            <p className="card-sentence"><Sentence parts={t.numbers(cover.places, cover[lang], cover.kinds)} /></p>
            <p className="h3">{isSV ? t.realSV : t.real}</p>
            <p className="text">{isSV ? t.missingSV : t.missing}</p>
            <p className="note">{t.asOf(marketName(market))}</p>
          </article>
        </div>
      </section>

      {/* ── Not built yet, said plainly ── */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="label-caps">{t.nextTitle}</p>
            <h2 className="h2"><Sentence parts={t.next} /></h2>
            <p className="text">{t.nextLead}</p>
          </div>
          <div className="grid">
            {FEATURES.map(f => {
              const [title, line] = (isSV && f.sv?.[lang]) || f[lang];
              return (
                <article className="card card-drawing" key={f.key}>
                  <h3 className="h3">{title}</h3>
                  <p className="text">{line}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── The two promises ── */}
      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2 className="h2">{t.promisesTitle}</h2></div>
          <div className="grid-2">
            {[SAY_NO[lang], NUMBERS_ARE_YOURS[lang]].map(p => (
              <article className="card card-promise" key={p.title}>
                <h3 className="h3">{p.title}</h3>
                <p className="text">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Investors and partners: short, and no market-size claims ── */}
      <section className="section">
        <div className="narrow">
          <article className="card home-box">
            <p className="label-caps">{t.invLabel}</p>
            <h2 className="h2">{t.invTitle}</h2>
            <p className="text">{t.invText}</p>
            <div className="btn-row">
              <Link className="btn-primary" to="/contact?for=investor">{t.invCta}</Link>
              <Link className="btn-ghost" to="/about">{t.invLink}</Link>
            </div>
          </article>
        </div>
      </section>

      {/* ── Leave an email. Posts to the app's Leads table; every submit is a
             live Airtable row, so test it with a fetch stub. ── */}
      <section className="section">
        <div className="narrow">
          <article className="card home-box">
            <h2 className="h2">{t.ctaTitle}</h2>
            <p className="text">{t.ctaSub}</p>
            {submitted ? (
              <div className="home-done" role="status">
                <p className="h3">✓ {t.success}</p>
                <a className="link" href={appUrl()}>{t.openApp}</a>
              </div>
            ) : (
              <>
                <form className="home-form" onSubmit={handleSubmit}>
                  <input className="input" type="text" autoComplete="name" placeholder={t.namePh} aria-label={t.namePh}
                    value={name} onChange={e => setName(e.target.value)} required />
                  <input className="input" type="email" autoComplete="email" placeholder={t.emailPh} aria-label={t.emailPh}
                    value={email} onChange={e => setEmail(e.target.value)} required />
                  <button type="submit" className="btn-primary" disabled={sending}>{sending ? t.sending : t.send}</button>
                </form>
                {error && (
                  <p className="form-error" role="alert">{t.error} <code>{error}</code></p>
                )}
                <a className="link" href={appUrl()}>{t.openApp}</a>
              </>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
