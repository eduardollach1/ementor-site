import { useMarket } from '../context/MarketContext';
import { APP_PATHS, COVERAGE, COVERAGE_AS_OF, MARKET_ORDER } from '../lib/appFacts';

// ── How it works, rewritten from what the app does today (December 2026) ──
//
// The old page walked through five steps that were partly the app of
// summer 2026: "9 venture types", "Bay Area cities", "CA-specific costs",
// eM Marketplace ordering, and a Pro tier "coming Q3 2026". Now it follows
// the app's two doors (Welcome.jsx): starting something, or already running
// one. Step titles and most sentences are the app's own
// (data/serviceAreas.js, data/useCases.js, MyBusiness.jsx, OwnerTrack.jsx,
// OwnerNotebook.jsx, Privacy.jsx).

const CONTENT = {
  en: {
    title: 'How eMentor works',
    sub: 'Two ways in: an idea you’re thinking about, or a business you already run.',
    starting: 'I’m thinking about starting something',
    running: 'I already run a business',

    startLabel: 'If you’re starting',
    startSteps: [
      { title: 'Pick the business, the place and your money',
        body: 'Choose the kind of business, the city, the money you have and the people on your team. It takes a few minutes.' },
      { title: 'Your launch score',
        body: 'Seven factors, scored out of 100, for your venture in your city.',
        bullets: ['70 and up is recommended.', '50 to 69: possible, with risks to review.', 'Under 50: high risk.', 'Compare locations: the same venture scored across every city we cover.'] },
      { title: 'Break-even — can this work?',
        body: 'What you need weekly to cover costs, before you commit to anything.',
        bullets: ['How much you need: what this venture actually takes to launch, and where the number comes from.'] },
      { title: 'Ways to improve, ranked by impact',
        body: 'What would make it work better, ordered by what each change is worth per week.',
        bullets: ['Raise your score: which factors are holding you back, and what actually moves each one.', 'Test it before you commit: a cheap way to find out whether people actually buy.'] },
    ],
    doorsTitle: 'Go straight to what you need',
    doors: [{ num: '5' }, ' ways in: raise money, borrow, run it day to day, grow or sell, or choose where to open.'],
    doorsLead: 'The first four end in a document you can hand to somebody.',

    runLabel: 'If you already run one',
    runSteps: [
      { title: 'Tell us about your business',
        body: 'Two questions, then we’ll show you what your dashboard would look like. If we don’t cover where you are yet, we’ll say so rather than pretend.' },
      { title: 'Note your days',
        body: 'In «My business», note what you sold and bought each day: whatever your till count, notebook or order slips say. A rough sum works too.',
        bullets: ['How am I doing? Your week against your plan.', 'For your accountant: the month day by day, with sales, purchases and other costs, and the totals.'],
        where: 'In the US and El Salvador' },
      { title: 'Your notebook, in the app',
        body: 'Take photos of 2 to 4 pages in a row of your notebook. The app reads what you sold each day and asks whether it understood. Only what you confirm is noted.',
        bullets: ['How it’s read: the photo goes to our server and to our artificial intelligence provider, which reads it. Then it’s deleted: we don’t keep the photo.'],
        where: 'In El Salvador' },
      { title: 'Your numbers are yours',
        body: 'Sharing: never without your permission, and every time. You choose what, and who with.',
        bullets: ['Take them with you, or delete them.', 'We’re not the government, and eMentor doesn’t hand over your numbers on its own. The law can require any company to hand over records.'] },
      { title: 'What your record shows a lender',
        body: 'Your operating history, in the form a lender reads it, and a straight answer when borrowing isn’t the right move yet.' },
    ],

    mentorLabel: 'Built in',
    mentorTitle: 'yourMentor',
    mentorSub: 'Ask about the business on your screen.',
    mentor: [
      ['From your numbers', 'Your questions go to yourMentor with the business on your screen, so it can answer.'],
      ['Talk to Eduardo', '“Talk to Eduardo” emails Eduardo your name, how to reach you, your question and a link to your business.'],
      ['Still learning', 'In El Salvador and in Spanish, yourMentor is still adapting. It knows the figures on your screen, but sales there are still estimates we are improving.'],
    ],

    whereLabel: 'Where it works',
    whereTitle: 'Four countries, in English and Spanish',
    cols: ['Country', 'Places', 'Kinds of business'],
    whereNote: `Counted from the app’s data in ${COVERAGE_AS_OF.en}. From public data, with every estimate labelled.`,

    costTitle: 'What it costs',
    cost: 'Free. You can use eMentor without an account; what you enter then stays on your device.',
  },
  es: {
    title: 'Cómo funciona eMentor',
    sub: 'Dos caminos: una idea que estás pensando, o un negocio que ya tienes.',
    starting: 'Estoy pensando en empezar algo',
    running: 'Ya tengo un negocio',

    startLabel: 'Si vas a empezar',
    startSteps: [
      { title: 'Elige el negocio, el lugar y tu dinero',
        body: 'Elige el tipo de negocio, la zona, el dinero que tienes y las personas de tu equipo. Toma unos minutos.' },
      { title: 'Tu puntaje de lanzamiento',
        body: 'Siete factores, sobre 100, para tu negocio en tu zona.',
        bullets: ['70 o más es recomendable.', 'De 50 a 69: posible, con riesgos que revisar.', 'Menos de 50: riesgo alto.', 'Comparar zonas: el mismo negocio, puntuado en cada zona que cubrimos.'] },
      { title: 'Punto de equilibrio — ¿esto puede funcionar?',
        body: 'Cuánto necesitas por semana para cubrir costos, antes de comprometerte a nada.',
        bullets: ['Cuánto necesitas: lo que de verdad cuesta arrancar este negocio, y de dónde sale ese número.'] },
      { title: 'Formas de mejorar, ordenadas por impacto',
        body: 'Lo que lo haría funcionar mejor, ordenado por lo que vale cada cambio por semana.',
        bullets: ['Sube tu puntaje: qué factores te están frenando, y qué mueve cada uno de verdad.', 'Pruébalo antes de comprometerte: una forma barata de saber si la gente de verdad compra.'] },
    ],
    doorsTitle: 'Ve directo a lo que necesitas',
    doors: [{ num: '5' }, ' caminos: buscar inversión, pedir un préstamo, manejarlo día a día, crecer o vender, o elegir dónde abrir.'],
    doorsLead: 'Los cuatro primeros terminan en un documento que le puedes entregar a alguien.',

    runLabel: 'Si ya tienes un negocio',
    runSteps: [
      { title: 'Cuéntanos de tu negocio',
        body: 'Dos preguntas, y después te mostramos cómo se vería tu panel. Si todavía no cubrimos tu zona, te lo decimos en vez de aparentar.' },
      { title: 'Anota tus días',
        body: 'En «Mi negocio», anota lo que vendiste y compraste cada día: lo que diga tu corte de caja, tu cuaderno o tus comandas. Un cálculo también sirve.',
        bullets: ['¿Cómo voy? Tu semana frente a tu plan.', 'Para tu contador: el mes día por día, con ventas, compras y otros gastos, y los totales.'],
        where: 'En Estados Unidos y El Salvador' },
      { title: 'Tu cuaderno, en la app',
        body: 'Tómale foto a 2 a 4 páginas seguidas de tu cuaderno. La app lee lo que vendiste cada día y te pregunta si lo entendió bien. Solo se anota lo que tú confirmes.',
        bullets: ['Cómo se lee: la foto va a nuestro servidor y a nuestro proveedor de inteligencia artificial, que la lee. Después se borra: no guardamos la foto.'],
        where: 'En El Salvador' },
      { title: 'Tus números son tuyos',
        body: 'Compartir: nunca sin tu permiso, y cada vez. Tú eliges qué y con quién.',
        bullets: ['Llévatelos o bórralos.', 'No somos del gobierno, y eMentor no entrega tus números por su cuenta. La ley sí puede obligar a cualquier empresa a entregar registros.'] },
      { title: 'Qué le muestra tu historial a un prestamista',
        body: 'Tu historial de operación, en la forma en que lo lee un prestamista, y una respuesta franca cuando pedir prestado todavía no es lo correcto.' },
    ],

    mentorLabel: 'Incluido',
    mentorTitle: 'tuMentor',
    mentorSub: 'Pregúntale sobre el negocio que tienes en pantalla.',
    mentor: [
      ['Con tus números', 'Tus preguntas a tuMentor van con el negocio que tienes en pantalla, para que pueda responder.'],
      ['Habla con Eduardo', '«Habla con Eduardo» le envía a Eduardo tu nombre, cómo contactarte, tu pregunta y un enlace a tu negocio.'],
      ['Todavía aprendiendo', 'tuMentor todavía se está adaptando a El Salvador y al español. Conoce las cifras de tu pantalla, pero las ventas aún son estimaciones que estamos mejorando.'],
    ],

    whereLabel: 'Dónde funciona',
    whereTitle: 'Cuatro países, en español y en inglés',
    cols: ['País', 'Lugares', 'Tipos de negocio'],
    whereNote: `Contado con los datos de la app en ${COVERAGE_AS_OF.es}. Con datos públicos, y cada estimado marcado.`,

    costTitle: 'Cuánto cuesta',
    cost: 'Gratis. Puedes usar eMentor sin una cuenta; lo que ingresas se queda entonces en tu dispositivo.',
  },
};

// The app's five doors (data/useCases.js), in the order its home page lists them.
const DOORS = [
  { en: ['Raise money from an investor', 'What the business is worth, what a stake returns, and by when — with the working shown.'],
    es: ['Levantar dinero de un inversionista', 'Cuánto vale el negocio, qué devuelve una participación y para cuándo — con el cálculo a la vista.'] },
  { en: ['Apply for a loan', 'What you can service, from which week, and what is left to run on after the payment.'],
    es: ['Pedir un préstamo', 'Cuánto puedes pagar, desde qué semana, y con cuánto te quedas para operar después de la cuota.'] },
  { en: ['Run it day to day', 'The days and hours that hurt, what each one costs you, and what to fix first.'],
    es: ['Manejarlo día a día', 'Los días y las horas que duelen, cuánto te cuesta cada uno, y qué arreglar primero.'] },
  { en: ['Grow, sell, or walk away', 'Whether the numbers say keep going, fix it first, or stop — with what it would fetch if you sold.'],
    es: ['Crecer, vender o soltarlo', 'Si los números dicen seguir, arreglar primero o parar — con cuánto valdría si lo vendes.'] },
  { en: ['Work out where to open', 'The same business priced in every city we cover, against who is already there.'],
    es: ['Definir dónde abrir', 'El mismo negocio costeado en cada zona que cubrimos, contra quién ya está ahí.'] },
];

function Sentence({ parts }) {
  return parts.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span> : <span key={i} className="num">{p.num}</span>));
}

function Steps({ steps }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li className="step" key={s.title}>
          <span className="step-num mono" aria-hidden="true">{i + 1}</span>
          <article className="card">
            <h3 className="h3">{s.title}</h3>
            {s.where && <p><span className="chip">{s.where}</span></p>}
            <p className="text">{s.body}</p>
            {s.bullets && (
              <ul className="step-bullets">
                {s.bullets.map(b => <li key={b}>{b}</li>)}
              </ul>
            )}
          </article>
        </li>
      ))}
    </ol>
  );
}

function Forks({ t }) {
  const { appUrl } = useMarket();
  return (
    <div className="home-forks">
      <a className="btn-primary" href={appUrl(APP_PATHS.starting)}>{t.starting}{'\u00a0'}→</a>
      <a className="btn-secondary" href={appUrl(APP_PATHS.running)}>{t.running}{'\u00a0'}→</a>
    </div>
  );
}

export default function HowItWorks() {
  const { lang, MARKETS, marketName } = useMarket();
  const t = CONTENT[lang];
  const byKey = Object.fromEntries(MARKETS.map(m => [m.key, m]));

  return (
    <>
      <section className="page-hero">
        <div className="narrow stack">
          <h1 className="h1">{t.title}</h1>
          <p className="lead">{t.sub}</p>
          <Forks t={t} />
        </div>
      </section>

      {/* ── Starting something ── */}
      <section className="section">
        <div className="narrow">
          <div className="section-head">
            <p className="label-caps">{t.startLabel}</p>
            <h2 className="h2">{t.starting}</h2>
          </div>
          <Steps steps={t.startSteps} />

          <article className="card" style={{ marginTop: 18 }}>
            <p className="label-caps">{t.doorsTitle}</p>
            <p className="card-sentence"><Sentence parts={t.doors} /></p>
            <ul className="doors">
              {DOORS.map(d => (
                <li key={d.en[0]}><b>{d[lang][0]}</b> <span>{d[lang][1]}</span></li>
              ))}
            </ul>
            <p className="note">{t.doorsLead}</p>
          </article>
        </div>
      </section>

      {/* ── Already running one ── */}
      <section className="section">
        <div className="narrow">
          <div className="section-head">
            <p className="label-caps">{t.runLabel}</p>
            <h2 className="h2">{t.running}</h2>
          </div>
          <Steps steps={t.runSteps} />
        </div>
      </section>

      {/* ── yourMentor / tuMentor: the name the app shows in each language ── */}
      <section className="section">
        <div className="narrow">
          <div className="section-head">
            <p className="label-caps">{t.mentorLabel}</p>
            <h2 className="h2">{t.mentorTitle}</h2>
            <p className="text">{t.mentorSub}</p>
          </div>
          <div className="stack">
            {t.mentor.map(([title, text]) => (
              <article className="card" key={title}>
                <h3 className="h3">{title}</h3>
                <p className="text">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Coverage, counted from the app's data (lib/appFacts.js) ── */}
      <section className="section">
        <div className="narrow">
          <article className="card">
            <p className="label-caps">{t.whereLabel}</p>
            <h2 className="h2">{t.whereTitle}</h2>
            <table className="cover">
              <thead>
                <tr>{t.cols.map(c => <th key={c} scope="col">{c}</th>)}</tr>
              </thead>
              <tbody>
                {MARKET_ORDER.map(key => {
                  const c = COVERAGE[key];
                  return (
                    <tr key={key}>
                      <th scope="row"><span aria-hidden="true">{byKey[key].flag}</span> {marketName(byKey[key])}</th>
                      <td><span className="fig">{c.places}</span> {c[lang]}</td>
                      <td className="fig">{c.kinds}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="note">{t.whereNote}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="narrow">
          <article className="card home-box">
            <h2 className="h2">{t.costTitle}</h2>
            <p className="text">{t.cost}</p>
            <Forks t={t} />
          </article>
        </div>
      </section>
    </>
  );
}
